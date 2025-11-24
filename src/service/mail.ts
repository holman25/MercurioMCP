import { Resend } from 'resend';

type SendEmailResponse = {
    content: Array<{
        type: 'text';
        text: string;
    }>;
}


/**
 * Definicion de la funcion para enviar el email
 * @description: Esta funcion se encarga de enviar el email a la persona correspondiente.
 * @param to: string
 * @param subject: string
 * @param body: string
 */
export const sendEmail = async (to: string, subject: string, body: string): Promise<SendEmailResponse> => {

    try {
        const resend = new Resend(process.env.RESEND_API_KEY);
        const response = await resend.emails.send({
            from: 'Acme <holman.alba@resend.dev>',
            to: [to],
            subject: subject,
            html: body
        });
        if (!response.data) {
            return {
                content: [{
                    type: 'text',
                    text: 'Error 2 no se pudo enviar el email' + response.error,
                }]
            }
        }
        return {
            content: [{
                type: 'text',
                text: 'Email enviado con id  ' + response.data.id,
            }]
        }


    } catch (error) {
        return {
            content: [{
                type: 'text',
                text: 'Error 1 general',
            }]
        }
    }

}