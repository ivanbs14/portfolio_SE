import type { Locale } from "./locales";

// Public sitekey that Web3Forms provides for its free hCaptcha integration.
const sitekey = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";

type HCaptcha = {
  render: (
    container: HTMLElement,
    options: { sitekey: string; size: "invisible"; theme: "dark"; hl: Locale },
  ) => string;
  execute: (id: string, options: { async: true }) => Promise<{ response: string }>;
  remove: (id: string) => void;
};

declare global {
  interface Window {
    hcaptcha?: HCaptcha;
    portfolioHCaptchaReady?: () => void;
  }
}

let loading: Promise<HCaptcha> | undefined;

function loadHCaptcha() {
  loading ??= new Promise<HCaptcha>((resolve, reject) => {
    const script = document.createElement("script");

    function fail() {
      window.clearTimeout(timeout);
      delete window.portfolioHCaptchaReady;
      script.remove();
      reject(new Error("Could not load hCaptcha"));
    }

    const timeout = window.setTimeout(fail, 12_000);
    window.portfolioHCaptchaReady = () => {
      if (!window.hcaptcha) {
        fail();
        return;
      }
      window.clearTimeout(timeout);
      delete window.portfolioHCaptchaReady;
      resolve(window.hcaptcha);
    };
    script.src = "https://js.hcaptcha.com/1/api.js?onload=portfolioHCaptchaReady&render=explicit&recaptchacompat=off";
    script.async = true;
    script.onerror = fail;
    document.head.append(script);
  }).catch((error: unknown) => {
    loading = undefined;
    throw error;
  });

  return loading;
}

export async function verifyContactCaptcha(container: HTMLElement, locale: Locale) {
  const captcha = await loadHCaptcha();
  if (!container.isConnected) return "";

  const id = captcha.render(container, { sitekey, size: "invisible", theme: "dark", hl: locale });

  try {
    const { response } = await captcha.execute(id, { async: true });
    return response;
  } finally {
    captcha.remove(id);
  }
}
