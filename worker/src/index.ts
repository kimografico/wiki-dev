// Webhook de Telegram que enlaza el bot con los workflows de la wiki.
//
// Flujo: Telegram POSTea cada actualización en /webhook → se comprueba el
// secret_token de la cabecera X-Telegram-Bot-Api-Secret-Token y que el remitente
// sea el usuario autorizado → se contesta 200 de inmediato → en segundo plano se
// lanza add-concept.yml (texto libre o /add) o add-todo.yml (/todo) por
// workflow_dispatch con el texto y el chat de notificación, y se avisa al chat
// del resultado. Así Telegram nunca espera.
//
// Los secretos llegan como bindings de cloudflare.config.ts (bindings.secret());
// el resto de configuración, igualmente desde el config, no se duplica aquí.
import { env } from "cloudflare:workers";

const API_TELEGRAM = "https://api.telegram.org";
const API_GITHUB = "https://api.github.com";
const WORKFLOW_CONCEPTO = "add-concept.yml";
const WORKFLOW_TODO = "add-todo.yml";

const AYUDA =
	"Escribe el concepto que quieras añadir a la wiki, por ejemplo:\n" +
	"/add closure\n" +
	"Para apuntar una tarea en TO-DO.md:\n" +
	"/todo añadir una nueva sección\n" +
	"En unos minutos recibirás la confirmación de si se ha publicado.";

const CONFIRMACION = "Recibido. En unos 5 minutos aproximadamente recibirás la confirmación.";
const RECHAZO = "No se pudo lanzar el alta. Revisa los logs de GitHub Actions.";

interface Mensaje {
	chat: { id: number };
	from?: { id: number };
	text?: string;
}

interface Actualizacion {
	message?: Mensaje;
}

/** Comparación en tiempo constante del secret_token de Telegram. */
function coincide(a: string, b: string): boolean {
	const x = new TextEncoder().encode(a);
	const y = new TextEncoder().encode(b);
	if (x.length !== y.length) return false;
	let diferencia = 0;
	for (let i = 0; i < x.length; i++) diferencia |= x[i]! ^ y[i]!;
	return diferencia === 0;
}

/** Sin cabecera o sin secreto configurado no hay autorización posible. */
export function autorizado(token: string | null, secreto: string): boolean {
	if (!token || !secreto) return false;
	return coincide(token, secreto);
}

/** Aviso al chat; un fallo de Telegram no debe tumbar el webhook. */
async function enviar(chatId: string, texto: string): Promise<void> {
	try {
		await fetch(`${API_TELEGRAM}/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({ chat_id: chatId, text: texto }),
		});
	} catch (error) {
		console.error("No se pudo enviar el aviso a Telegram:", error);
	}
}

/** Lanza un workflow con sus inputs y el chat; false si GitHub no lo acepta. */
async function lanzarWorkflow(
	workflow: string,
	inputs: Record<string, string>,
	chatId: string,
): Promise<boolean> {
	try {
		const respuesta = await fetch(
			`${API_GITHUB}/repos/${env.GITHUB_REPO}/actions/workflows/${workflow}/dispatches`,
			{
				method: "POST",
				headers: {
					authorization: `Bearer ${env.GITHUB_TOKEN}`,
					accept: "application/vnd.github+json",
					"content-type": "application/json",
					// GitHub rechaza con 403 las peticiones sin User-Agent y
					// workerd no envía una por defecto.
					"user-agent": "wiki-telegram-webhook",
					"x-github-api-version": "2022-11-28",
				},
				body: JSON.stringify({
					ref: "main",
					inputs: { ...inputs, chat_id: chatId },
				}),
			},
		);
		if (!respuesta.ok) {
			const detalle = await respuesta.text().catch(() => "");
			console.error(`GitHub respondió ${respuesta.status} al lanzar el workflow: ${detalle}`);
		}
		return respuesta.ok;
	} catch (error) {
		console.error("No se pudo contactar con GitHub:", error);
		return false;
	}
}

export default {
	async fetch(request, _env, ctx) {
		if (request.method !== "POST" || new URL(request.url).pathname !== "/webhook") {
			return new Response("No encontrado", { status: 404 });
		}

		const token = request.headers.get("X-Telegram-Bot-Api-Secret-Token");
		if (!autorizado(token, env.TELEGRAM_SECRET)) {
			return new Response("No autorizado", { status: 401 });
		}

		let actualizacion: Actualizacion;
		try {
			actualizacion = (await request.json()) as Actualizacion;
		} catch {
			return new Response("Petición inválida", { status: 400 });
		}

		// Todo lo que no sea un mensaje de texto del usuario autorizado se
		// ignora en silencio: Telegram espera siempre un 200 y avisar a
		// terceros revelaría que el bot está vivo.
		const mensaje = actualizacion.message;
		if (!mensaje?.text || !mensaje.from) return new Response(null, { status: 200 });
		if (String(mensaje.from.id) !== env.TELEGRAM_ALLOWED_USER_ID) {
			return new Response(null, { status: 200 });
		}

		const chatId = String(mensaje.chat.id);
		const texto = mensaje.text.trim();
		if (texto === "/start" || texto.startsWith("/start ")) {
			ctx.waitUntil(enviar(chatId, AYUDA));
			return new Response(null, { status: 200 });
		}

		// /todo va a un workflow sin LLM que añade el texto a TO-DO.md.
		if (/^\/todo(?:@\w+)?(?:\s|$)/.test(texto)) {
			const tarea = texto.replace(/^\/todo(?:@\w+)?\s*/, "").trim();
			if (!tarea) {
				ctx.waitUntil(enviar(chatId, "Falta la tarea: escribe /todo <tarea>."));
				return new Response(null, { status: 200 });
			}
			ctx.waitUntil(
				lanzarWorkflow(WORKFLOW_TODO, { todo: tarea }, chatId).then((aceptado) =>
					enviar(chatId, aceptado ? CONFIRMACION : RECHAZO),
				),
			);
			return new Response(null, { status: 200 });
		}

		// El concepto es todo el texto; "/add" es un prefijo opcional.
		const concepto = texto.replace(/^\/add(?:@\w+)?\s*/, "").trim();
		if (!concepto) {
			ctx.waitUntil(enviar(chatId, "Falta el concepto: escribe /add <concepto>."));
			return new Response(null, { status: 200 });
		}

		ctx.waitUntil(
			lanzarWorkflow(WORKFLOW_CONCEPTO, { prompt: concepto }, chatId).then((aceptado) =>
				enviar(chatId, aceptado ? CONFIRMACION : RECHAZO),
			),
		);
		return new Response(null, { status: 200 });
	},
} satisfies ExportedHandler;
