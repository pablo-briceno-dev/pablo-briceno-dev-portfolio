import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import React from "react";
import { BulletItem, BulletList } from "../components/layouts/BulletList";
import { SectionLabel } from "../components/layouts/SectionLabel";

// Usa exactamente el mismo nombre que en la ficha de Google Play.
const APP_NAME = "kaku Budget";
const DEVELOPER = "Pablo Briceño Dev";
const CONTACT_EMAIL = "pablo.briceno.dev@gmail.com";
const PRIVACY_URL = "https://pablo-briceno-dev.vercel.app/privacy-policy-kaku";

type Block = {
  title: string;
  paragraphs?: React.ReactNode[];
  bullets?: React.ReactNode[];
};

const Email = () => (
  <Link href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</Link>
);
const Privacy = ({ label }: { label: string }) => (
  <Link href={PRIVACY_URL} target="_blank" rel="noopener noreferrer">
    {label}
  </Link>
);

const es: Block[] = [
  {
    title: "1. Aceptación de los términos",
    paragraphs: [
      <>
        Al descargar, instalar o utilizar la aplicación{" "}
        <strong>{APP_NAME}</strong> (en adelante, «la App»), aceptas quedar
        vinculado por estos Términos y Condiciones. Si no estás de acuerdo, no
        uses la App.
      </>,
    ],
  },
  {
    title: "2. Descripción de la App",
    paragraphs: [
      <>
        {APP_NAME} es una herramienta de gestión financiera personal diseñada
        para ayudarte a registrar y controlar tus ingresos y gastos. La App
        opera principalmente <strong>sin conexión</strong> y almacena tus datos
        de manera local en tu dispositivo.
      </>,
      <>
        La App es solo una herramienta de registro y organización.{" "}
        <strong>
          No ofrece asesoría financiera, contable, fiscal ni de inversión
        </strong>
        , y las decisiones que tomes a partir de la información que registres
        son de tu exclusiva responsabilidad.
      </>,
    ],
  },
  {
    title: "3. Propiedad intelectual",
    paragraphs: [
      <>
        Todo el contenido, código, diseño y marcas relacionadas con {APP_NAME}{" "}
        son propiedad de <strong>{DEVELOPER}</strong> o de sus licenciantes. No
        se concede ningún derecho de uso comercial, reproducción, ingeniería
        inversa o distribución sin autorización expresa. Tu uso de la App se
        limita a una licencia personal, limitada, revocable y no exclusiva.
      </>,
    ],
  },
  {
    title: "4. Uso de la App",
    bullets: [
      "Debes ser mayor de edad o contar con el consentimiento de tus padres o tutores para usar la App. La App no está dirigida a menores de 13 años.",
      "Eres responsable de la seguridad de tu dispositivo y de tu cuenta de Google (si usas la sincronización con Drive).",
      "No está permitido usar la App para fines ilegales o fraudulentos, ni intentar vulnerar, copiar o modificar su funcionamiento.",
    ],
  },
  {
    title: "5. Protección biométrica",
    paragraphs: [
      <>
        La App puede ofrecer el desbloqueo mediante <strong>biometría</strong>{" "}
        (huella dactilar o reconocimiento facial). Esta funcionalidad es{" "}
        <strong>opcional</strong> y la gestiona el sistema operativo de tu
        dispositivo: la App solo recibe el resultado de la verificación
        (aprobada o rechazada). <strong>No almacenamos ni transmitimos</strong>{" "}
        tus datos biométricos en ningún momento.
      </>,
    ],
  },
  {
    title: "6. Sincronización con Google Drive y copias de seguridad",
    paragraphs: [
      <>
        Si activas la sincronización, la App creará copias de seguridad de tus
        datos en tu propia cuenta de Google Drive. Esto es{" "}
        <strong>voluntario</strong> y solo tú tienes acceso a esos archivos. No
        compartimos ni accedemos a tu información almacenada en Drive. El uso de
        Google Drive está sujeto a los términos de Google.
      </>,
      <>
        Como tus datos se guardan principalmente en tu dispositivo, desinstalar
        la App, borrar sus datos, restablecer o perder el dispositivo puede
        eliminar tu información de forma permanente si no tienes una copia de
        seguridad. Mantener copias de seguridad es responsabilidad tuya.
      </>,
    ],
  },
  {
    title: "7. Funciones premium y compras dentro de la App",
    paragraphs: [
      <>
        La App ofrece una <strong>compra única</strong> dentro de la aplicación
        para desbloquear funciones premium. No es una suscripción: se paga una
        sola vez y no hay cobros recurrentes.
      </>,
      <>
        Las compras se procesan a través de Google Play, y los pagos, impuestos
        y reembolsos se rigen por los términos y las políticas de reembolso de
        Google Play. No tenemos acceso a tus datos de pago. Para gestionar el
        acceso a las funciones premium, la compra puede validarse mediante
        servicios de terceros, como se describe en nuestra{" "}
        <Privacy label="Política de Privacidad" />.
      </>,
      <>
        Podemos mejorar, modificar o actualizar las funciones de la App,
        incluidas las premium, para mantenerla funcionando y segura. La App no
        muestra anuncios.
      </>,
    ],
  },
  {
    title: "8. Privacidad",
    paragraphs: [
      <>
        El tratamiento de tu información se describe en nuestra{" "}
        <Privacy label="Política de Privacidad" />, que forma parte de estos
        términos.
      </>,
    ],
  },
  {
    title: "9. Suspensión y terminación",
    paragraphs: [
      <>
        Puedes dejar de usar la App en cualquier momento desinstalándola.
        Podemos suspender o limitar el acceso a la App si incumples estos
        términos o si es necesario por razones legales o de seguridad.
      </>,
    ],
  },
  {
    title: "10. Limitación de responsabilidad",
    paragraphs: [
      <>
        {APP_NAME} se proporciona «tal cual» y «según disponibilidad». No
        garantizamos que la App esté libre de errores, que sea ininterrumpida ni
        que la información que muestre sea exacta para tus necesidades. En la
        máxima medida permitida por la ley aplicable, no seremos responsables
        por daños directos, indirectos o consecuentes derivados del uso de la
        App, incluida la pérdida de datos. Nada en estos términos limita los
        derechos que la ley te reconoce como consumidor.
      </>,
    ],
  },
  {
    title: "11. Modificaciones",
    paragraphs: [
      <>
        Nos reservamos el derecho de actualizar estos términos en cualquier
        momento. La versión vigente siempre estará disponible en este enlace. El
        uso continuado de la App tras los cambios implica tu aceptación de los
        mismos.
      </>,
    ],
  },
  {
    title: "12. Ley aplicable",
    paragraphs: [
      <>
        Estos términos se rigen por las leyes de la República de Colombia. Las
        controversias se someterán a los tribunales competentes de Colombia, sin
        perjuicio de los derechos que te otorguen las normas imperativas de
        protección al consumidor de tu país de residencia.
      </>,
    ],
  },
  {
    title: "13. Contacto",
    paragraphs: [
      <>
        Si tienes preguntas sobre estos términos, escríbenos a <Email />.
      </>,
    ],
  },
];

/* const en: Block[] = [
  {
    title: "1. Acceptance of the terms",
    paragraphs: [
      <>
        By downloading, installing or using the application{" "}
        <strong>{APP_NAME}</strong> (the “App”), you agree to be bound by these
        Terms and Conditions. If you do not agree, do not use the App.
      </>,
    ],
  },
  {
    title: "2. Description of the App",
    paragraphs: [
      <>
        {APP_NAME} is a personal finance tool designed to help you record and
        track your income and expenses. The App works mainly{" "}
        <strong>offline</strong> and stores your data locally on your device.
      </>,
      <>
        The App is only a tool for recording and organizing information.{" "}
        <strong>
          It does not provide financial, accounting, tax or investment advice
        </strong>
        , and any decision you make based on the information you record is
        solely your responsibility.
      </>,
    ],
  },
  {
    title: "3. Intellectual property",
    paragraphs: [
      <>
        All content, code, design and trademarks related to {APP_NAME} are the
        property of <strong>{DEVELOPER}</strong> or its licensors. No right to
        commercial use, reproduction, reverse engineering or distribution is
        granted without express authorization. Your use of the App is limited to
        a personal, limited, revocable, non-exclusive license.
      </>,
    ],
  },
  {
    title: "4. Use of the App",
    bullets: [
      "You must be of legal age or have the consent of your parents or guardians to use the App. The App is not directed at children under 13.",
      "You are responsible for the security of your device and your Google account (if you use Drive sync).",
      "You may not use the App for illegal or fraudulent purposes, or try to break, copy or modify how it works.",
    ],
  },
  {
    title: "5. Biometric protection",
    paragraphs: [
      <>
        The App may offer unlocking with <strong>biometrics</strong>{" "}
        (fingerprint or face recognition). This feature is{" "}
        <strong>optional</strong> and is handled by your device’s operating
        system: the App only receives the result of the check (approved or
        rejected). <strong>We never store or transmit</strong> your biometric
        data.
      </>,
    ],
  },
  {
    title: "6. Google Drive sync and backups",
    paragraphs: [
      <>
        If you turn on sync, the App will create backups of your data in your
        own Google Drive account. This is <strong>voluntary</strong> and only
        you can access those files. We do not share or access the information
        stored in your Drive. Your use of Google Drive is subject to Google’s
        terms.
      </>,
      <>
        Because your data is stored mainly on your device, uninstalling the App,
        clearing its data, or resetting or losing your device may permanently
        delete your information if you have no backup. Keeping backups is your
        responsibility.
      </>,
    ],
  },
  {
    title: "7. Premium features and in-app purchases",
    paragraphs: [
      <>
        The App offers a <strong>one-time in-app purchase</strong> to unlock
        premium features. It is not a subscription: you pay once and there are
        no recurring charges.
      </>,
      <>
        Purchases are processed through Google Play, and payments, taxes and
        refunds are governed by Google Play’s terms and refund policies. We do
        not have access to your payment details. To manage access to premium
        features, your purchase may be validated through third-party services,
        as described in our <Privacy label="Privacy Policy" />.
      </>,
      <>
        We may improve, change or update the App’s features, including premium
        ones, to keep it working and secure. The App does not show ads.
      </>,
    ],
  },
  {
    title: "8. Privacy",
    paragraphs: [
      <>
        How we handle your information is described in our{" "}
        <Privacy label="Privacy Policy" />, which is part of these terms.
      </>,
    ],
  },
  {
    title: "9. Suspension and termination",
    paragraphs: [
      <>
        You can stop using the App at any time by uninstalling it. We may
        suspend or limit access to the App if you breach these terms or when
        required for legal or security reasons.
      </>,
    ],
  },
  {
    title: "10. Limitation of liability",
    paragraphs: [
      <>
        {APP_NAME} is provided “as is” and “as available”. We do not guarantee
        that the App will be error-free, uninterrupted, or that the information
        it shows will be accurate for your needs. To the fullest extent
        permitted by applicable law, we will not be liable for direct, indirect
        or consequential damages arising from use of the App, including data
        loss. Nothing in these terms limits the rights that the law gives you as
        a consumer.
      </>,
    ],
  },
  {
    title: "11. Changes",
    paragraphs: [
      <>
        We reserve the right to update these terms at any time. The current
        version will always be available at this link. Continued use of the App
        after changes means you accept them.
      </>,
    ],
  },
  {
    title: "12. Governing law",
    paragraphs: [
      <>
        These terms are governed by the laws of the Republic of Colombia.
        Disputes will be submitted to the competent courts of Colombia, without
        prejudice to any mandatory consumer protection rights you have in your
        country of residence.
      </>,
    ],
  },
  {
    title: "13. Contact",
    paragraphs: [
      <>
        If you have questions about these terms, write to us at <Email />.
      </>,
    ],
  },
]; */

const renderBlocks = (blocks: Block[]) =>
  blocks.map((block) => (
    <React.Fragment key={block.title}>
      <Typography variant="h2" gutterBottom>
        {block.title}
      </Typography>
      {block.paragraphs?.map((p, i) => (
        <Typography
          key={i}
          variant="body1"
          sx={{
            mb: i === block.paragraphs!.length - 1 ? 3 : 1.5,
            color: "text.secondary",
          }}
        >
          {p}
        </Typography>
      ))}
      {block.bullets && (
        <BulletList sx={{ mb: 3 }}>
          {block.bullets.map((b, i) => (
            <BulletItem key={i}>{b}</BulletItem>
          ))}
        </BulletList>
      )}
    </React.Fragment>
  ));

const UpdatedNote: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Box
    sx={{
      bgcolor: "background.paper",
      py: 2,
      px: 2.5,
      borderRadius: 1,
      border: "1px solid",
      borderColor: "divider",
      borderLeft: "3px solid",
      borderLeftColor: "primary.main",
      mb: 3,
    }}
  >
    <Typography align="left" sx={{ color: "primary.main", fontSize: "1.1rem" }}>
      {children}
    </Typography>
  </Box>
);

export const TermsKaku: React.FC = () => {
  return (
    <Box>
      {/* <Typography variant="body2" sx={{ mb: 2, color: "text.secondary" }}>
        <Link href="#terms-es">Español</Link> · <Link href="#terms-en">English</Link>
      </Typography> */}

      <Box id="terms-es" component="section" lang="es">
        <SectionLabel>Términos y Condiciones · {APP_NAME}</SectionLabel>
        {renderBlocks(es)}
        <UpdatedNote>
          <strong>Última actualización:</strong> 4 de noviembre de 2026.
        </UpdatedNote>
      </Box>

      {/* <Divider sx={{ my: 5 }} />
 
      <Box id="terms-en" component="section" lang="en">
        <SectionLabel>Terms and Conditions · {APP_NAME}</SectionLabel>
        {renderBlocks(en)}
        <UpdatedNote>
          <strong>Last updated:</strong> November 4, 2026.
        </UpdatedNote>
      </Box> */}
    </Box>
  );
};
