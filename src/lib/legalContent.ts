import type { Language } from "@/lib/i18n";

// Legal notice (mentions légales) and privacy policy, in the 5 site languages.
// The French version is the reference text; translations are provided for convenience.

export type LegalSection = { heading: string; paragraphs: string[] };
export type LegalDoc = { title: string; updated: string; sections: LegalSection[] };

const COMPANY = {
  name: "Shape Market",
  capital: "1 000 €",
  rcs: "RCS Paris 991 381 872",
  vat: "FR13991381872",
  address: "110 rue Réaumur, 75002 Paris, France",
  email: "contact@shapemarket.fr",
  host: "GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA (https://github.com)",
};

const UPDATED = "2026-12-06";

export const legalNotice: Record<Language, LegalDoc> = {
  fr: {
    title: "Mentions légales",
    updated: `Dernière mise à jour : 6 décembre 2026`,
    sections: [
      {
        heading: "Éditeur du site",
        paragraphs: [
          `${COMPANY.name}, société par actions simplifiée (SAS) au capital de ${COMPANY.capital}, immatriculée au ${COMPANY.rcs}.`,
          `Siège social : ${COMPANY.address}.`,
          `Numéro de TVA intracommunautaire : ${COMPANY.vat}.`,
          `Contact : ${COMPANY.email}.`,
        ],
      },
      {
        heading: "Directeur de la publication",
        paragraphs: [`Le Président de ${COMPANY.name} SAS.`],
      },
      {
        heading: "Hébergeur",
        paragraphs: [COMPANY.host],
      },
      {
        heading: "Propriété intellectuelle",
        paragraphs: [
          `L'ensemble des contenus de ce site (textes, images, logos, éléments graphiques) est la propriété de ${COMPANY.name} ou est utilisé avec autorisation. Toute reproduction, représentation ou diffusion, totale ou partielle, sans autorisation écrite préalable est interdite.`,
        ],
      },
      {
        heading: "Données personnelles et cookies",
        paragraphs: [
          "Le traitement des données personnelles et l'utilisation des cookies sont décrits dans notre politique de confidentialité.",
        ],
      },
    ],
  },
  en: {
    title: "Legal notice",
    updated: "Last updated: 6 December 2026",
    sections: [
      {
        heading: "Website publisher",
        paragraphs: [
          `${COMPANY.name}, a French simplified joint-stock company (SAS) with a share capital of ${COMPANY.capital}, registered with the ${COMPANY.rcs}.`,
          `Registered office: ${COMPANY.address}.`,
          `EU VAT number: ${COMPANY.vat}.`,
          `Contact: ${COMPANY.email}.`,
        ],
      },
      {
        heading: "Publication director",
        paragraphs: [`The President of ${COMPANY.name} SAS.`],
      },
      {
        heading: "Hosting provider",
        paragraphs: [COMPANY.host],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          `All content on this website (texts, images, logos, graphic elements) is the property of ${COMPANY.name} or is used with permission. Any full or partial reproduction, representation or distribution without prior written consent is prohibited.`,
        ],
      },
      {
        heading: "Personal data and cookies",
        paragraphs: ["How we process personal data and use cookies is described in our privacy policy."],
      },
      {
        heading: "Language",
        paragraphs: ["This is a translation provided for convenience. The French version is the reference text."],
      },
    ],
  },
  es: {
    title: "Aviso legal",
    updated: "Última actualización: 6 de diciembre de 2026",
    sections: [
      {
        heading: "Editor del sitio",
        paragraphs: [
          `${COMPANY.name}, sociedad por acciones simplificada (SAS) de derecho francés con un capital social de ${COMPANY.capital}, inscrita en el ${COMPANY.rcs}.`,
          `Domicilio social: ${COMPANY.address}.`,
          `Número de IVA intracomunitario: ${COMPANY.vat}.`,
          `Contacto: ${COMPANY.email}.`,
        ],
      },
      {
        heading: "Director de la publicación",
        paragraphs: [`El Presidente de ${COMPANY.name} SAS.`],
      },
      {
        heading: "Alojamiento",
        paragraphs: [COMPANY.host],
      },
      {
        heading: "Propiedad intelectual",
        paragraphs: [
          `Todos los contenidos de este sitio (textos, imágenes, logotipos, elementos gráficos) son propiedad de ${COMPANY.name} o se utilizan con autorización. Queda prohibida cualquier reproducción, representación o difusión, total o parcial, sin autorización previa por escrito.`,
        ],
      },
      {
        heading: "Datos personales y cookies",
        paragraphs: ["El tratamiento de los datos personales y el uso de cookies se describen en nuestra política de privacidad."],
      },
      {
        heading: "Idioma",
        paragraphs: ["Esta traducción se ofrece a título informativo. La versión francesa es el texto de referencia."],
      },
    ],
  },
  pt: {
    title: "Aviso legal",
    updated: "Última atualização: 6 de dezembro de 2026",
    sections: [
      {
        heading: "Editor do site",
        paragraphs: [
          `${COMPANY.name}, sociedade por ações simplificada (SAS) de direito francês com capital social de ${COMPANY.capital}, registrada no ${COMPANY.rcs}.`,
          `Sede social: ${COMPANY.address}.`,
          `Número de IVA intracomunitário: ${COMPANY.vat}.`,
          `Contato: ${COMPANY.email}.`,
        ],
      },
      {
        heading: "Diretor da publicação",
        paragraphs: [`O Presidente da ${COMPANY.name} SAS.`],
      },
      {
        heading: "Hospedagem",
        paragraphs: [COMPANY.host],
      },
      {
        heading: "Propriedade intelectual",
        paragraphs: [
          `Todo o conteúdo deste site (textos, imagens, logotipos, elementos gráficos) é de propriedade da ${COMPANY.name} ou é utilizado com autorização. É proibida qualquer reprodução, representação ou divulgação, total ou parcial, sem autorização prévia por escrito.`,
        ],
      },
      {
        heading: "Dados pessoais e cookies",
        paragraphs: ["O tratamento de dados pessoais e o uso de cookies estão descritos em nossa política de privacidade."],
      },
      {
        heading: "Idioma",
        paragraphs: ["Esta tradução é fornecida a título informativo. A versão francesa é o texto de referência."],
      },
    ],
  },
  zh: {
    title: "法律声明",
    updated: "最后更新：2026年12月6日",
    sections: [
      {
        heading: "网站发布者",
        paragraphs: [
          `${COMPANY.name}，法国简化股份有限公司（SAS），注册资本 ${COMPANY.capital}，注册号 ${COMPANY.rcs}。`,
          `注册地址：${COMPANY.address}。`,
          `欧盟增值税号：${COMPANY.vat}。`,
          `联系方式：${COMPANY.email}。`,
        ],
      },
      {
        heading: "出版负责人",
        paragraphs: [`${COMPANY.name} SAS 总裁。`],
      },
      {
        heading: "网站托管",
        paragraphs: [COMPANY.host],
      },
      {
        heading: "知识产权",
        paragraphs: [
          `本网站所有内容（文字、图片、标志、图形元素）均归 ${COMPANY.name} 所有或经授权使用。未经事先书面许可，禁止全部或部分复制、展示或传播。`,
        ],
      },
      {
        heading: "个人数据与 Cookie",
        paragraphs: ["个人数据的处理及 Cookie 的使用详见我们的隐私政策。"],
      },
      {
        heading: "语言",
        paragraphs: ["本译文仅供参考，以法文版本为准。"],
      },
    ],
  },
};

export const privacyPolicy: Record<Language, LegalDoc> = {
  fr: {
    title: "Politique de confidentialité",
    updated: "Dernière mise à jour : 6 décembre 2026",
    sections: [
      {
        heading: "Responsable du traitement",
        paragraphs: [
          `${COMPANY.name} SAS, ${COMPANY.address} (${COMPANY.email}), est responsable des traitements de données personnelles réalisés via ce site.`,
        ],
      },
      {
        heading: "Demandes de contact",
        paragraphs: [
          "Ce site ne comporte aucun formulaire et n'enregistre aucune donnée de contact. Si vous nous écrivez par e-mail, nous traitons les informations que vous nous communiquez (notamment nom, adresse e-mail et contenu du message).",
          "Finalité : répondre à votre demande et, le cas échéant, préparer une relation commerciale. Base légale : notre intérêt légitime à répondre aux demandes et les mesures précontractuelles prises à votre demande.",
          "Durée de conservation : 3 ans à compter du dernier échange, sauf relation contractuelle ultérieure.",
          "Destinataires : les seules personnes habilitées de Shape Market. Nos e-mails sont hébergés par Google (Google Workspace) et Microsoft (Microsoft 365).",
        ],
      },
      {
        heading: "Mesure d'audience (Google Analytics)",
        paragraphs: [
          "Avec votre accord uniquement, nous utilisons Google Analytics 4 pour mesurer la fréquentation du site (pages vues, provenance, type d'appareil). Les adresses IP sont anonymisées. Sans votre accord, aucun cookie de mesure d'audience n'est déposé.",
          "Base légale : votre consentement, que vous pouvez retirer à tout moment via le lien « Gérer les cookies » en bas de page. Les cookies Google Analytics sont conservés 13 mois au maximum.",
          "Votre choix (acceptation ou refus) est enregistré dans votre navigateur pour ne pas vous le redemander à chaque visite.",
        ],
      },
      {
        heading: "Hébergement et transferts hors de l'Union européenne",
        paragraphs: [
          "Le site est hébergé par GitHub, Inc. (États-Unis), qui peut traiter des données techniques de connexion (adresse IP, navigateur) pour assurer la sécurité et le bon fonctionnement du service. Google LLC (États-Unis) intervient pour la mesure d'audience et la messagerie, et Microsoft Corporation (États-Unis) pour la messagerie.",
          "Ces transferts sont encadrés par le cadre de protection des données UE-États-Unis (Data Privacy Framework) et, à défaut, par les clauses contractuelles types de la Commission européenne.",
        ],
      },
      {
        heading: "Vos droits",
        paragraphs: [
          "Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité de vos données, ainsi que du droit de définir des directives relatives à leur sort après votre décès.",
          `Pour exercer ces droits : ${COMPANY.email}. Vous pouvez également introduire une réclamation auprès de la CNIL (www.cnil.fr).`,
        ],
      },
    ],
  },
  en: {
    title: "Privacy policy",
    updated: "Last updated: 6 December 2026",
    sections: [
      {
        heading: "Data controller",
        paragraphs: [
          `${COMPANY.name} SAS, ${COMPANY.address} (${COMPANY.email}), is the controller of personal data processed through this website.`,
        ],
      },
      {
        heading: "Contact requests",
        paragraphs: [
          "This website has no contact form and does not store any contact data. If you email us, we process the information you provide (in particular your name, email address and the content of your message).",
          "Purpose: to answer your request and, where relevant, prepare a business relationship. Legal basis: our legitimate interest in answering requests and pre-contractual steps taken at your request.",
          "Retention: 3 years from our last exchange, unless a contractual relationship follows.",
          "Recipients: authorised Shape Market staff only. Our email is hosted by Google (Google Workspace) and Microsoft (Microsoft 365).",
        ],
      },
      {
        heading: "Audience measurement (Google Analytics)",
        paragraphs: [
          "Only with your consent, we use Google Analytics 4 to measure website traffic (pages viewed, referral source, device type). IP addresses are anonymised. Without your consent, no analytics cookie is set.",
          "Legal basis: your consent, which you can withdraw at any time using the \"Manage cookies\" link at the bottom of the page. Google Analytics cookies are kept for a maximum of 13 months.",
          "Your choice (accept or refuse) is stored in your browser so that we do not ask you again on every visit.",
        ],
      },
      {
        heading: "Hosting and transfers outside the European Union",
        paragraphs: [
          "The website is hosted by GitHub, Inc. (United States), which may process technical connection data (IP address, browser) to keep the service secure and working. Google LLC (United States) provides audience measurement and email, and Microsoft Corporation (United States) provides email.",
          "These transfers are covered by the EU-US Data Privacy Framework and, failing that, by the European Commission's standard contractual clauses.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "Under the GDPR and French data protection law, you have the right to access, rectify, erase, restrict, object to and port your data, and to set instructions regarding your data after your death.",
          `To exercise these rights: ${COMPANY.email}. You may also lodge a complaint with the French data protection authority, the CNIL (www.cnil.fr).`,
          "This is a translation provided for convenience. The French version is the reference text.",
        ],
      },
    ],
  },
  es: {
    title: "Política de privacidad",
    updated: "Última actualización: 6 de diciembre de 2026",
    sections: [
      {
        heading: "Responsable del tratamiento",
        paragraphs: [
          `${COMPANY.name} SAS, ${COMPANY.address} (${COMPANY.email}), es responsable del tratamiento de los datos personales realizados a través de este sitio.`,
        ],
      },
      {
        heading: "Solicitudes de contacto",
        paragraphs: [
          "Este sitio no incluye ningún formulario ni almacena datos de contacto. Si nos escribe por correo electrónico, tratamos la información que nos comunica (en particular su nombre, dirección de correo electrónico y el contenido de su mensaje).",
          "Finalidad: responder a su solicitud y, en su caso, preparar una relación comercial. Base jurídica: nuestro interés legítimo en responder a las solicitudes y las medidas precontractuales adoptadas a petición suya.",
          "Plazo de conservación: 3 años desde el último intercambio, salvo relación contractual posterior.",
          "Destinatarios: únicamente el personal autorizado de Shape Market. Nuestro correo electrónico está alojado por Google (Google Workspace) y Microsoft (Microsoft 365).",
        ],
      },
      {
        heading: "Medición de audiencia (Google Analytics)",
        paragraphs: [
          "Solo con su consentimiento, utilizamos Google Analytics 4 para medir el tráfico del sitio (páginas vistas, procedencia, tipo de dispositivo). Las direcciones IP se anonimizan. Sin su consentimiento, no se instala ninguna cookie de medición de audiencia.",
          "Base jurídica: su consentimiento, que puede retirar en cualquier momento mediante el enlace «Gestionar cookies» al pie de la página. Las cookies de Google Analytics se conservan como máximo 13 meses.",
          "Su elección (aceptar o rechazar) se guarda en su navegador para no volver a preguntarle en cada visita.",
        ],
      },
      {
        heading: "Alojamiento y transferencias fuera de la Unión Europea",
        paragraphs: [
          "El sitio está alojado por GitHub, Inc. (Estados Unidos), que puede tratar datos técnicos de conexión (dirección IP, navegador) para garantizar la seguridad y el funcionamiento del servicio. Google LLC (Estados Unidos) interviene para la medición de audiencia y el correo electrónico, y Microsoft Corporation (Estados Unidos) para el correo electrónico.",
          "Estas transferencias están amparadas por el Marco de Privacidad de Datos UE-EE. UU. y, en su defecto, por las cláusulas contractuales tipo de la Comisión Europea.",
        ],
      },
      {
        heading: "Sus derechos",
        paragraphs: [
          "De acuerdo con el RGPD y la ley francesa de protección de datos, usted tiene derecho de acceso, rectificación, supresión, limitación, oposición y portabilidad de sus datos, así como a establecer directrices sobre su destino tras su fallecimiento.",
          `Para ejercer estos derechos: ${COMPANY.email}. También puede presentar una reclamación ante la autoridad francesa de protección de datos, la CNIL (www.cnil.fr).`,
          "Esta traducción se ofrece a título informativo. La versión francesa es el texto de referencia.",
        ],
      },
    ],
  },
  pt: {
    title: "Política de privacidade",
    updated: "Última atualização: 6 de dezembro de 2026",
    sections: [
      {
        heading: "Controlador dos dados",
        paragraphs: [
          `${COMPANY.name} SAS, ${COMPANY.address} (${COMPANY.email}), é a controladora dos dados pessoais tratados por meio deste site.`,
        ],
      },
      {
        heading: "Pedidos de contato",
        paragraphs: [
          "Este site não possui formulário e não armazena dados de contato. Se você nos escrever por e-mail, tratamos as informações que nos fornecer (em especial nome, endereço de e-mail e conteúdo da mensagem).",
          "Finalidade: responder ao seu pedido e, se for o caso, preparar uma relação comercial. Base legal: nosso interesse legítimo em responder aos pedidos e as medidas pré-contratuais tomadas a seu pedido.",
          "Prazo de conservação: 3 anos a partir do último contato, salvo relação contratual posterior.",
          "Destinatários: apenas as pessoas autorizadas da Shape Market. Nosso e-mail é hospedado pelo Google (Google Workspace) e pela Microsoft (Microsoft 365).",
        ],
      },
      {
        heading: "Medição de audiência (Google Analytics)",
        paragraphs: [
          "Somente com o seu consentimento, utilizamos o Google Analytics 4 para medir o tráfego do site (páginas vistas, origem, tipo de dispositivo). Os endereços IP são anonimizados. Sem o seu consentimento, nenhum cookie de medição de audiência é instalado.",
          "Base legal: o seu consentimento, que você pode retirar a qualquer momento pelo link \"Gerenciar cookies\" no rodapé da página. Os cookies do Google Analytics são conservados por no máximo 13 meses.",
          "A sua escolha (aceitar ou recusar) é salva no seu navegador para não perguntarmos novamente a cada visita.",
        ],
      },
      {
        heading: "Hospedagem e transferências para fora da União Europeia",
        paragraphs: [
          "O site é hospedado pela GitHub, Inc. (Estados Unidos), que pode tratar dados técnicos de conexão (endereço IP, navegador) para garantir a segurança e o funcionamento do serviço. O Google LLC (Estados Unidos) atua na medição de audiência e no e-mail, e a Microsoft Corporation (Estados Unidos) no e-mail.",
          "Essas transferências são amparadas pelo Data Privacy Framework UE-EUA e, na falta dele, pelas cláusulas contratuais padrão da Comissão Europeia.",
        ],
      },
      {
        heading: "Seus direitos",
        paragraphs: [
          "De acordo com o RGPD e a lei francesa de proteção de dados, você tem direito de acesso, retificação, exclusão, limitação, oposição e portabilidade dos seus dados, bem como de definir diretrizes sobre o destino deles após o seu falecimento.",
          `Para exercer esses direitos: ${COMPANY.email}. Você também pode apresentar uma reclamação à autoridade francesa de proteção de dados, a CNIL (www.cnil.fr).`,
          "Esta tradução é fornecida a título informativo. A versão francesa é o texto de referência.",
        ],
      },
    ],
  },
  zh: {
    title: "隐私政策",
    updated: "最后更新：2026年12月6日",
    sections: [
      {
        heading: "数据控制者",
        paragraphs: [
          `${COMPANY.name} SAS（${COMPANY.address}，${COMPANY.email}）为通过本网站处理个人数据的控制者。`,
        ],
      },
      {
        heading: "联系请求",
        paragraphs: [
          "本网站不设联系表单，也不存储任何联系数据。如您通过电子邮件与我们联系，我们将处理您提供的信息（尤其是姓名、电子邮箱及邮件内容）。",
          "目的：回复您的请求，并在适用时建立业务关系。法律依据：我们回复请求的合法利益，以及应您要求采取的合同前措施。",
          "保存期限：自最后一次往来起 3 年，后续建立合同关系的除外。",
          "接收方：仅限 Shape Market 授权人员。我们的电子邮件由 Google（Google Workspace）和 Microsoft（Microsoft 365）托管。",
        ],
      },
      {
        heading: "访问统计（Google Analytics）",
        paragraphs: [
          "仅在您同意的情况下，我们使用 Google Analytics 4 统计网站访问情况（浏览页面、来源、设备类型）。IP 地址经过匿名化处理。未经您同意，不会设置任何统计类 Cookie。",
          "法律依据：您的同意，您可随时通过页面底部的「管理 Cookie」链接撤回。Google Analytics Cookie 最长保存 13 个月。",
          "您的选择（接受或拒绝）会保存在您的浏览器中，以免每次访问时重复询问。",
        ],
      },
      {
        heading: "托管及向欧盟以外地区的传输",
        paragraphs: [
          "本网站由 GitHub, Inc.（美国）托管，其可能为保障服务安全与正常运行而处理技术连接数据（IP 地址、浏览器）。Google LLC（美国）提供访问统计和电子邮件服务，Microsoft Corporation（美国）提供电子邮件服务。",
          "上述传输受欧盟-美国数据隐私框架（Data Privacy Framework）保护，如不适用，则受欧盟委员会标准合同条款保护。",
        ],
      },
      {
        heading: "您的权利",
        paragraphs: [
          "根据《通用数据保护条例》（GDPR）及法国数据保护法，您享有访问、更正、删除、限制处理、反对处理及数据可携带的权利，并可就您身故后数据的处理作出指示。",
          `行使上述权利请联系：${COMPANY.email}。您也可以向法国数据保护机构 CNIL（www.cnil.fr）提出投诉。`,
          "本译文仅供参考，以法文版本为准。",
        ],
      },
    ],
  },
};

export const legalUi: Record<
  Language,
  { legal: string; privacy: string; manageCookies: string; back: string }
> = {
  fr: { legal: "Mentions légales", privacy: "Confidentialité", manageCookies: "Gérer les cookies", back: "Retour à l'accueil" },
  en: { legal: "Legal notice", privacy: "Privacy", manageCookies: "Manage cookies", back: "Back to home" },
  es: { legal: "Aviso legal", privacy: "Privacidad", manageCookies: "Gestionar cookies", back: "Volver al inicio" },
  pt: { legal: "Aviso legal", privacy: "Privacidade", manageCookies: "Gerenciar cookies", back: "Voltar ao início" },
  zh: { legal: "法律声明", privacy: "隐私政策", manageCookies: "管理 Cookie", back: "返回首页" },
};

export const LEGAL_UPDATED = UPDATED;
