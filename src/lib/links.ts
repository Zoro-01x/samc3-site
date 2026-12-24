const wa = (msg: string) =>
  `https://wa.me/918141429433?text=${encodeURIComponent(msg)}`;

export const WA_HOURS =
  "Mon–Sat, 10am–9pm IST — replies usually within 6 working hours";

export const links = {
  whatsapp: (msg = "Hi Sam, I run a business in Surat. The manual work eating my week is: ") =>
    wa(msg),
  whatsappService: (service: string) =>
    wa(`Hi Sam, I want to automate this first: ${service}. My business is in Surat and the manual part is:`),
  whatsappCalc: (hours: number, people: number) =>
    wa(
      `Hi Sam, I used the calculator on your site: roughly ${hours} hrs/week across ${people} people on repetitive work (~${hours * 52} hrs/year). The biggest chunk is:`
    ),
  instagram: `https://ig.me/m/x0__sam__0x?text=${encodeURIComponent(
    "Hi Sam, I found your site. I run a business in Surat and want to talk about one manual task I want software for:"
  )}`,
  github: "https://github.com/Zoro-01x",
};
