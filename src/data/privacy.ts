import type { Locale } from './site';

type PrivacyContent = {
  description: string;
  updatedLabel: string;
  languageLinkLabel: string;
  intro: string;
  sections: { heading: string; paragraphs: string[]; link?: { label: string; href: string } }[];
};

const whatsappPolicyUrl = 'https://www.whatsapp.com/legal/privacy-policy';
const privacyEmail = 'hello@solwave.dev';
const privacyContactLink = { label: privacyEmail, href: `mailto:${privacyEmail}` };

export const privacyUpdatedOn = '2026-11-27';

export const privacyContent: Record<Locale, PrivacyContent> = {
  es: {
    description: 'Cómo trata Solwave los datos personales para gestionar avisos de citas por WhatsApp Business.',
    updatedLabel: 'Última actualización:',
    languageLinkLabel: 'Read this policy in English',
    intro: 'Este aviso describe cómo Solwave trata datos personales para gestionar avisos de citas por WhatsApp Business para los negocios que usan el servicio.',
    sections: [
      {
        heading: 'Responsable y contacto de privacidad',
        paragraphs: [
          'Responsable: Solwave.',
          'Ubicación de Solwave: Zapopan, Jalisco, México.',
        ],
        link: privacyContactLink,
      },
      {
        heading: 'Datos que usamos para los avisos',
        paragraphs: [
          'Recibimos del formulario de reserva o de la agenda del negocio que gestiona tu cita el nombre, teléfono, servicios solicitados, fecha, hora, duración, referencia y estado de la cita. Según el aviso, usamos también el precio confirmado, cuando existe. Si registras una elección sobre WhatsApp, guardamos la elección, cuándo y por qué vía se registró y la versión del texto de consentimiento.',
          'Si el negocio tiene habilitados los avisos y das tu consentimiento, Solwave usa estos datos para avisarte cuando se recibe tu solicitud o cuando se confirma, modifica o cancela tu cita. La integración también puede enviar al personal autorizado del negocio un aviso de nueva solicitud, que puede incluir tu número, y un resumen de la agenda diaria. Los avisos internos sirven para gestionar la agenda y se gestionan por separado de tu elección de recibir avisos. Tu permiso para WhatsApp cubre únicamente los avisos de la cita.',
          'Meta puede enviar a Solwave el identificador del mensaje, el estado de envío, entrega, lectura o fallo y la fecha y hora del evento. Si escribes al número de la integración, Meta también puede remitir el número, el nombre de perfil y el contenido del mensaje. Usamos los registros de mensajería para comprobar el funcionamiento y la entrega, diagnosticar incidencias y evitar envíos duplicados.',
        ],
      },
      {
        heading: 'Consentimiento y retiro',
        paragraphs: [
          'Cuando el formulario de reserva ofrezca avisos por WhatsApp, podrás elegir recibirlos mediante una casilla opcional que aparece desmarcada. Puedes enviar la solicitud de cita sin marcarla. Si el negocio registra la cita directamente, solo puede habilitar avisos para esa cita si cuenta con tu permiso documentado.',
          'Puedes retirar tu consentimiento en cualquier momento. Pide al negocio que gestiona tu cita que registre el retiro o escríbenos al correo de privacidad indicado en este aviso. Incluye el teléfono asociado o la referencia para localizar la cita. El retiro detiene futuros avisos por WhatsApp para esa cita y puedes seguir gestionándola con el negocio.',
        ],
      },
      {
        heading: 'Quién interviene',
        paragraphs: [
          'El negocio con el que reservas gestiona las solicitudes y citas, registra el consentimiento cuando corresponde y puede tener su propio aviso para el formulario de reservas. Solwave opera la integración que prepara los avisos y recibe los eventos de WhatsApp.',
          'Meta opera la plataforma WhatsApp Business. Recibe el número de destino y los datos incluidos en cada aviso para procesar y entregar el mensaje y comunicar su estado. Amazon Web Services (AWS) aloja en Estados Unidos la infraestructura que ejecuta la integración y almacena sus registros.',
        ],
        link: { label: 'Política de privacidad de WhatsApp', href: whatsappPolicyUrl },
      },
      {
        heading: 'Conservación',
        paragraphs: [
          'La infraestructura conserva el registro de la cita y la elección de consentimiento en la agenda. Guarda temporalmente los eventos recibidos de Meta, incluido el contenido cuando el evento trae un mensaje entrante, y los registros de envío utilizados para comprobar el resultado y evitar duplicados. Los registros técnicos de mensajería tienen vencimiento independiente del registro de la cita y del consentimiento.',
        ],
      },
      {
        heading: 'Derechos ARCO y límites al uso o divulgación',
        paragraphs: [
          'Puedes solicitar acceso a tus datos personales, su rectificación, su cancelación u oponerte a su tratamiento. También puedes solicitar que se limite su uso o divulgación. Envía la solicitud al correo de privacidad indicado en este aviso.',
          'Indica tu nombre, un medio para recibir la respuesta, el derecho que deseas ejercer y, cuando corresponda, los datos a los que te refieres y los cambios solicitados. La referencia de la cita puede ayudar a localizar los datos. Para tramitar la solicitud, deberás acreditar tu identidad y, si actúas en representación de otra persona, también tu representación. Te indicaremos cómo hacerlo de forma segura y responderemos dentro de los plazos previstos por la legislación aplicable.',
          'Para cambios, cancelaciones o consultas sobre la cita o el formulario de reservas, contacta directamente al negocio con el que reservaste.',
        ],
      },
      {
        heading: 'Cambios a este aviso',
        paragraphs: [
          'Publicaremos las actualizaciones de este aviso en esta página y en su versión en inglés, con la fecha de actualización.',
        ],
      },
    ],
  },
  en: {
    description: 'How Solwave handles personal data to manage appointment notifications through WhatsApp Business.',
    updatedLabel: 'Last updated:',
    languageLinkLabel: 'Leer este aviso en español',
    intro: 'This policy describes how Solwave handles personal data to manage appointment notifications through WhatsApp Business for businesses using the service.',
    sections: [
      {
        heading: 'Controller and privacy contact',
        paragraphs: [
          'Controller: Solwave.',
          'Solwave’s location: Zapopan, Jalisco, Mexico.',
        ],
        link: privacyContactLink,
      },
      {
        heading: 'Data we use for notifications',
        paragraphs: [
          'We receive your name, phone number, requested services, appointment date, time, duration, reference and status from the booking form or appointment system of the business managing your appointment. Depending on the notice, we also use the confirmed price when available. When you record a WhatsApp preference, we keep your choice, when and how it was recorded, and the version of the consent wording.',
          'If the business has enabled notifications and you give consent, Solwave uses this data to notify you when your request is received or your appointment is confirmed, changed, or canceled. The integration can also send authorized staff at the business a new-request notice, which may include your number, and a daily schedule summary. These internal notices help staff manage the schedule and are handled separately from your choice to receive notifications. Your WhatsApp permission covers appointment notices only.',
          'Meta may send Solwave the message ID, whether the message was sent, delivered, read or failed, and the time of the event. If you write to the number used by the integration, Meta may also forward your phone number, profile name, and message content. We use messaging records to check that the integration and delivery are working, troubleshoot issues, and prevent duplicate sends.',
        ],
      },
      {
        heading: 'Consent and withdrawal',
        paragraphs: [
          'When the booking form offers WhatsApp notifications, you can opt in using an optional checkbox that starts unchecked. You can submit an appointment request without checking it. If the business books the appointment directly, it can enable notices for that appointment only if it has your documented permission.',
          'You can withdraw consent at any time. Ask the business managing your appointment to record the withdrawal or write to the privacy email in this policy. Include the associated phone number or appointment reference so we can locate it. Withdrawing consent stops future WhatsApp notices for that appointment, and you can continue to manage it with the business.',
        ],
      },
      {
        heading: 'Who is involved',
        paragraphs: [
          'The business you book with manages booking requests and appointments, records consent where applicable, and may have its own privacy notice for the booking form. Solwave operates the integration that prepares notifications and receives WhatsApp events.',
          'Meta operates the WhatsApp Business Platform. It receives the destination number and information included in each notice to process and deliver the message and report its status. Amazon Web Services (AWS) hosts the infrastructure that runs the integration and stores its records in the United States.',
        ],
        link: { label: 'WhatsApp Privacy Policy', href: whatsappPolicyUrl },
      },
      {
        heading: 'Retention',
        paragraphs: [
          'The infrastructure keeps the appointment and consent choice in the appointment system. It temporarily stores events received from Meta, including content when an event contains an incoming message, and sending records used to check the result and prevent duplicates. Technical messaging records expire independently of the appointment and consent record.',
        ],
      },
      {
        heading: 'Access, rectification, cancellation, objection, and limits on use or disclosure',
        paragraphs: [
          'You can request access to your personal data, ask for it to be corrected or canceled, or object to its processing. You can also ask us to limit its use or disclosure. Send your request to the privacy email in this policy.',
          'Include your name, a way to reach you with a response, the right you want to exercise and, where applicable, the data your request concerns and the changes you seek. An appointment reference can help locate the data. To process your request, you will need to verify your identity and, if acting for someone else, your authority to represent them. We will explain how to do this securely and respond within the timelines set by applicable law.',
          'For changes, cancellations, or questions about your appointment or the booking form, contact the business you booked with directly.',
        ],
      },
      {
        heading: 'Changes to this policy',
        paragraphs: [
          'We will post updates to this policy on this page and on its Spanish counterpart, with the date of the update.',
        ],
      },
    ],
  },
};
