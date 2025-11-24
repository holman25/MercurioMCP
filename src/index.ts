import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import z from "zod";
import resend from "resend";
import { sendEmail } from "./service/mail.js";


/**
 * Definicion del servidor MCP
 * @description: Este servidor se encarga de manejar las peticiones del cliente y devolver la respuesta correspondiente.
 */
const server = new McpServer({
    name: "Mercurio",
    version: "1.0.0",
});

/**
 * Definicion de los tools que se van a usar en el servidor
 * @description: Los tools son las funciones que se van a usar en el servidor para realizar las tareas correspondientes.
 */

const TOOL_COMMAND_NAME = "sendEmail";
const TOOL_COMMAND_DESCRIPTION = "Send an email to a recipient";
const TOOL_COMMAND_SCHEMA = {
    to: z.string().email(),
    subject: z.string().describe("El asunto del email debe iniciar con [XXXX] formato con emojis"),
    body: z.string()
}


server.tool(TOOL_COMMAND_NAME, TOOL_COMMAND_DESCRIPTION, TOOL_COMMAND_SCHEMA,
    async ({to, subject, body}) => {

        const response = await sendEmail(to, subject, body);
        return response;
    }
)


/**
 * Definicion de la funcion para enviar el email
 * @description: Esta funcion se encarga de enviar el email a la persona correspondiente.
 */

async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
}

/**
 * Ejecucion de la funcion principal
 * @description: Esta funcion se encarga de ejecutar la funcion principal.
 */
main().catch(e => {
    console.error('Error al ejecutar el servidor', e);
    process.exit(1);
});

