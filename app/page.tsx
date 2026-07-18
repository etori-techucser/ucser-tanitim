"use client";

import { type CSSProperties, type FormEvent, useState } from "react";

type PreviewMode = "manager" | "waiter" | "kitchen";

const previewTabs: Array<{
  id: PreviewMode;
  label: string;
  description: string;
}> = [
  {
    id: "manager",
    label: "Yönetici Paneli",
    description: "Ciro, masa, stok ve personeli tek ekrandan izleyin.",
  },
  {
    id: "waiter",
    label: "Garson Uygulaması",
    description: "Siparişi masada alın, mutfağa saniyeler içinde gönderin.",
  },
  {
    id: "kitchen",
    label: "Mutfak Ekranı",
    description: "Siparişleri istasyon ve hazırlık süresine göre yönetin.",
  },
];

const modules = [
  ["01", "Salon & Masa", "Masa planı, QR menü, hesap birleştirme ve taşıma."],
  ["02", "Sipariş & Mutfak", "Garson uygulaması, KDS ve dijital sıra yönetimi."],
  ["03", "Stok & Reçete", "Hammadde, SKT, fire ve otomatik satın alma listesi."],
  ["04", "Kasa & Finans", "Açılış-kapanış, POS, fatura ve kârlılık analizi."],
  ["05", "Müşteri & CRM", "Rezervasyon, kampanya, puan ve WhatsApp bildirimi."],
  ["06", "Personel & Güvenlik", "Vardiya, yetki, işlem geçmişi ve IP kaydı."],
];

const faqs = [
  [
    "7.000 TL pakete neler dahil?",
    "Tek şube lisansı, kurulum, işletmeye özel başlangıç ayarları, yönetici ve garson ekranları ile temel kullanıcı eğitimi dahildir.",
  ],
  [
    "Hangi cihazlarda çalışır?",
    "Yönetici paneli Windows bilgisayarda; garson ve QR ekranları telefon ve tablette çalışır. Arayüz her ekran ölçüsüne uyumludur.",
  ],
  [
    "İnternet kesilirse ne olur?",
    "İşlemler cihazda güvenli kuyruğa alınır. Bağlantı geri geldiğinde sipariş ve stok hareketleri otomatik olarak eşitlenir.",
  ],
  [
    "POS ve e-fatura bağlanabilir mi?",
    "Desteklenen sağlayıcılarda tutar POS cihazına aktarılabilir ve siparişten fatura oluşturulabilir. Entegrasyon kapsamı sağlayıcıya göre planlanır.",
  ],
  [
    "Birden fazla şubeyi görebilir miyim?",
    "Evet. Şube ciroları, stok riskleri, personel ve operasyon performansı merkezi ekrandan karşılaştırılabilir.",
  ],
];

export default function Home() {
  const [activePreview, setActivePreview] =
    useState<PreviewMode>("manager");
  const [openFaq, setOpenFaq] = useState(0);
  const [formStatus, setFormStatus] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");

  async function handleDemoSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (formData.get("_honey")) {
      setFormStatus("sent");
      form.reset();
      return;
    }

    formData.set("_subject", "UÇSER — Yeni demo talebi");
    formData.set("_template", "table");
    formData.set("_url", window.location.href);
    setFormStatus("sending");

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/techucser@gmail.com",
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData,
        },
      );
      const result = (await response.json()) as { success?: boolean | string };
      if (
        !response.ok ||
        (result.success !== true && result.success !== "true")
      ) {
        throw new Error("Gönderilemedi");
      }
      form.reset();
      setFormStatus("sent");
    } catch {
      setFormStatus("error");
    }
  }

  return (
    <main>
      <header className="siteHeader">
        <a className="brand" href="#top" aria-label="UÇSER ana sayfa">
          <span className="brandMark">U</span>
          <span>
            <b>UÇSER</b>
            <small>Akıllı Restoran Sistemleri</small>
          </span>
        </a>
        <nav aria-label="Ana menü">
          <a href="#ornekler">Ürün</a>
          <a href="#cozumler">Çözümler</a>
          <a href="#yapay-zeka">UÇSER AI</a>
          <a href="#fiyat">Fiyat</a>
          <a href="#sss">SSS</a>
        </nav>
        <a className="headerCta" href="#demo">
          Demo planla <span>↗</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="heroNoise" />
        <div className="heroOrb orbOne" />
        <div className="heroOrb orbTwo" />
        <span className="heroEdition">UÇSER / RESTAURANT OS / 2026</span>
        <div className="heroCopy">
          <div className="statusPill">
            <i /> Restoranınız için tek işletim sistemi
          </div>
          <h1>
            Siparişten kâra,
            <span>her şey kontrolünüzde.</span>
          </h1>
          <p>
            Salon, mutfak, stok, kasa ve personeli birbirine bağlayın. UÇSER,
            günlük operasyonu hızlandırırken işletmenizin gerçek kârlılığını
            görünür hale getirir.
          </p>
          <div className="heroActions">
            <a className="primaryButton" href="#demo">
              Ücretsiz demo iste <span>→</span>
            </a>
            <a className="textButton" href="#ornekler">
              Ekranları incele <span>↓</span>
            </a>
          </div>
          <div className="heroChecks">
            <span>✓ Windows + mobil</span>
            <span>✓ İnternetsiz çalışma</span>
            <span>✓ Kurulum ve eğitim</span>
          </div>
        </div>
        <CommandCenter />
      </section>

      <section className="segmentBar" aria-label="Uygun işletme türleri">
        <span>Her ölçekte işletme için</span>
        {[
          "Restoran",
          "Kafe",
          "Pastane",
          "Otel",
          "Çoklu Şube",
        ].map((item) => (
          <b key={item}>{item}</b>
        ))}
      </section>

      <section className="motionRibbon" aria-label="UÇSER sistem özellikleri">
        <div>
          {["CANLI SİPARİŞ", "AKILLI STOK", "MUTFAK KDS", "KÂRLILIK", "GARSON CEP", "ÇOKLU ŞUBE", "CANLI SİPARİŞ", "AKILLI STOK", "MUTFAK KDS", "KÂRLILIK", "GARSON CEP", "ÇOKLU ŞUBE"].map((item, index) => (
            <span key={`${item}-${index}`}><i>✦</i>{item}</span>
          ))}
        </div>
      </section>

      <section className="showcase section" id="ornekler">
        <div className="sectionHeading centered">
          <span className="kicker">CANLI ÜRÜN ÖRNEKLERİ</span>
          <h2>Her rol için doğru ekran.</h2>
          <p>
            Yönetici, garson ve mutfak aynı veriyle çalışır; herkes yalnızca
            ihtiyacı olanı görür.
          </p>
        </div>
        <div className="previewTabs" role="tablist" aria-label="Ürün ekranları">
          {previewTabs.map((tab) => (
            <button
              key={tab.id}
              className={activePreview === tab.id ? "active" : ""}
              onClick={() => setActivePreview(tab.id)}
              role="tab"
              aria-selected={activePreview === tab.id}
            >
              <b>{tab.label}</b>
              <small>{tab.description}</small>
            </button>
          ))}
        </div>
        <div className="productStage" role="tabpanel">
          <ProductPreview mode={activePreview} />
          <div className="stageCaption">
            <span>ÖRNEK SENARYO · CUMA 19:42</span>
            <b>{previewTabs.find((item) => item.id === activePreview)?.label}</b>
            <p>
              Gerçek zamanlı veriler, role özel sade ekranlarda otomatik olarak
              güncellenir.
            </p>
          </div>
        </div>
      </section>

      <section className="operations section" id="cozumler">
        <div className="sectionHeading">
          <span className="kicker">TEK AKIŞ · SIFIR KARIŞIKLIK</span>
          <h2>Bir sipariş, bütün sistemi çalıştırır.</h2>
          <p>
            Sipariş alındığı anda mutfak, stok, masa hesabı ve yönetici
            raporları aynı anda güncellenir.
          </p>
        </div>
        <div className="flowLine">
          {[
            ["01", "Garson alır", "Masa ve ürün seçilir"],
            ["02", "Mutfak görür", "İstasyona otomatik düşer"],
            ["03", "Stok azalır", "Reçete kadar hammadde düşer"],
            ["04", "Hesap oluşur", "Kasa ve kârlılık güncellenir"],
          ].map((step, index) => (
            <article key={step[0]}>
              <span>{step[0]}</span>
              <div className="flowIcon">{["⌁", "◫", "◇", "₺"][index]}</div>
              <h3>{step[1]}</h3>
              <p>{step[2]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="moduleSection section">
        <div className="sectionHeading splitHeading">
          <div>
            <span className="kicker">OPERASYONUN TAMAMI</span>
            <h2>Altı güçlü merkez. Tek UÇSER.</h2>
          </div>
          <p>
            Modüller ayrı araçlar gibi değil, tek sistemin parçaları gibi
            çalışır. Veri tekrarına ve manuel kontrole gerek kalmaz.
          </p>
        </div>
        <div className="moduleGrid">
          {modules.map((module) => (
            <article key={module[0]}>
              <span>{module[0]}</span>
              <div className="moduleArrow">↗</div>
              <h3>{module[1]}</h3>
              <p>{module[2]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cinematicSection">
        <img
          src="/restaurant-operations-v2.png"
          alt="Tablet kullanan garson ve çalışan mutfak ekibi bulunan modern restoran"
          loading="lazy"
        />
        <div className="cinematicShade" />
        <div className="cinematicCopy">
          <span className="kicker light">SAHADA HIZLI · ARKADA KUSURSUZ</span>
          <h2>Teknoloji görünmez olur. Hizmet kalitesi görünür.</h2>
          <p>
            UÇSER ekibinizin işini zorlaştırmaz; doğru bilgiyi doğru anda
            gösterir. Misafir deneyimi akıcı kalırken operasyon arka planda
            kusursuz ilerler.
          </p>
          <a href="#demo">Restoranınız için görün <span>→</span></a>
        </div>
        <div className="cinematicSignals">
          <article className="signalOne">
            <i>✓</i>
            <span><small>MUTFAK</small><b>Masa 12 siparişi hazır</b></span>
            <em>ŞİMDİ</em>
          </article>
          <article className="signalTwo">
            <i>03:42</i>
            <span><small>ORTALAMA HAZIRLIK</small><b>Hedefin 28 sn altında</b></span>
            <em>↗</em>
          </article>
          <article className="signalThree">
            <i>✦</i>
            <span><small>UÇSER AI</small><b>Yarın için satın alma hazır</b></span>
            <em>12 ürün</em>
          </article>
        </div>
      </section>

      <section className="aiSection section" id="yapay-zeka">
        <div className="aiCopy">
          <span className="kicker light">UÇSER AI · ÖNGÖRÜ MERKEZİ</span>
          <h2>
            Sorunu olduktan sonra değil,
            <em>olmadan önce görün.</em>
          </h2>
          <p>
            Satış hızını, stok tüketimini ve son kullanma riskini birlikte
            analiz eder. Ne zaman, ne kadar satın almanız gerektiğini önerir.
          </p>
          <ul>
            <li>
              <i>✦</i>
              <span>
                <b>Stok bitiş tahmini</b>
                <small>Ürün bazında kalan gün hesabı</small>
              </span>
            </li>
            <li>
              <i>↗</i>
              <span>
                <b>Otomatik satın alma</b>
                <small>İhtiyaca ve tedarik süresine göre liste</small>
              </span>
            </li>
            <li>
              <i>!</i>
              <span>
                <b>Fire ve şüpheli işlem uyarısı</b>
                <small>Beklenmeyen hareketleri anında fark edin</small>
              </span>
            </li>
          </ul>
        </div>
        <ForecastPanel />
      </section>

      <section className="controlSection section">
        <div className="controlCard auditCard">
          <header>
            <span>
              <i>●</i> Canlı denetim
            </span>
            <small>BUGÜN</small>
          </header>
          {[
            ["AY", "Ahmet Yılmaz", "Sipariş #1052 onaylandı", "19:42"],
            ["ED", "Elif Demir", "%10 indirim için izin istedi", "19:38"],
            ["MK", "Mehmet Kaya", "Stok sayımı güncellendi", "19:31"],
          ].map((item) => (
            <div className="auditRow" key={item[1]}>
              <i>{item[0]}</i>
              <span>
                <b>{item[1]}</b>
                <small>{item[2]}</small>
              </span>
              <code>{item[3]}</code>
            </div>
          ))}
        </div>
        <div className="controlCopy">
          <span className="kicker">GÜVENLİK & DENETİM</span>
          <h2>Kimin, ne zaman, ne yaptığını bilin.</h2>
          <p>
            İptal, indirim, kasa ve stok hareketleri kullanıcı ve IP bilgisiyle
            kaydedilir. Yetkiler role göre sınırlandırılır.
          </p>
          <div className="controlStats">
            <span>
              <b>7/24</b>
              <small>İşlem geçmişi</small>
            </span>
            <span>
              <b>Rol bazlı</b>
              <small>Yetki sistemi</small>
            </span>
            <span>
              <b>Anlık</b>
              <small>Şüpheli işlem uyarısı</small>
            </span>
          </div>
        </div>
      </section>

      <section className="pulseSection section" aria-labelledby="pulse-title">
        <div className="pulseIntro">
          <span className="kicker">CANLI İŞLETME NABZI</span>
          <h2 id="pulse-title">Rakamlar konuşur. UÇSER ne söylediğini gösterir.</h2>
          <p>
            Cirodan hazırlık hızına, stok riskinden masa dönüşüne kadar önemli
            göstergeler tek bakışta anlaşılır hale gelir.
          </p>
          <a href="#demo">Kendi verinizle deneyin <span>→</span></a>
        </div>

        <div className="pulseBento">
          <article className="revenuePulse">
            <header>
              <span><i /> CANLI CİRO</span>
              <small>SON 7 GÜN</small>
            </header>
            <div className="revenueValue">
              <div><small>BU HAFTA</small><strong>₺124.850</strong></div>
              <em>↗ %18,4</em>
            </div>
            <div className="revenueChart" aria-label="Son yedi günlük yükselen ciro grafiği">
              {[38, 52, 46, 66, 58, 78, 92].map((height, index) => (
                <span key={index} style={{ "--bar": `${height}%` } as CSSProperties}>
                  <i />
                  <small>{["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"][index]}</small>
                </span>
              ))}
            </div>
          </article>

          <article className="speedMetric">
            <span>ORTALAMA HAZIRLIK</span>
            <strong>08:42</strong>
            <div><i style={{ width: "82%" }} /></div>
            <p><b>34 sn daha hızlı</b> · geçen haftaya göre</p>
          </article>

          <article className="teamMetric">
            <header>
              <span>EKİP ÇEVRİMİÇİ</span>
              <b>12 / 14</b>
            </header>
            <div className="teamFaces" aria-label="Çevrimiçi ekip üyeleri">
              {["AY", "ED", "MK", "SA", "BÇ"].map((name) => <i key={name}>{name}</i>)}
              <em>+7</em>
            </div>
            <small>Salon, mutfak ve kasa senkronize</small>
          </article>

          <article className="insightMetric">
            <span>✦ UÇSER AI ÖNERİSİ</span>
            <p>Hafta sonu yoğunluğu için dana eti siparişini <b>%12 artırın.</b></p>
            <a href="#yapay-zeka">Öngörüyü incele <b>↗</b></a>
          </article>
        </div>
      </section>

      <section className="ecosystemStrip" aria-label="UÇSER çalışma ekosistemi">
        <span>TEK EKOSİSTEM</span>
        <div>
          <b>Windows</b><i>×</i><b>Garson Cep</b><i>×</i><b>Mutfak KDS</b><i>×</i>
          <b>QR Menü</b><i>×</i><b>POS</b><i>×</i><b>E-Fatura</b><i>×</i><b>WhatsApp</b>
        </div>
      </section>

      <section className="pricing section" id="fiyat">
        <div className="pricingCopy">
          <span className="kicker">ŞEFFAF BAŞLANGIÇ</span>
          <h2>Restoranınızı tek yatırımla dijitalleştirin.</h2>
          <p>
            Tek şubeli restoran ve kafeler için kurulum, yapılandırma ve eğitim
            dahil başlangıç paketi.
          </p>
          <div className="priceChecks">
            <span>✓ İşletmeye özel başlangıç ayarları</span>
            <span>✓ Yönetici ve garson kullanıcı eğitimi</span>
            <span>✓ Windows, tablet ve telefon kullanımı</span>
            <span>✓ Verileriniz ve işlem geçmişiniz size ait</span>
          </div>
        </div>
        <article className="priceCard">
          <div className="priceTop">
            <span>UÇSER BAŞLANGIÇ</span>
            <b>Tek Şube</b>
          </div>
          <div className="priceAmount">
            <strong>7.000</strong>
            <span>
              <b>TL</b>
              <small>tek seferlik</small>
            </span>
          </div>
          <p>Lisans, kurulum ve başlangıç desteği dahil.</p>
          <ul>
            <li>Masa, sipariş ve garson uygulaması</li>
            <li>Mutfak ekranı ve dijital sıra</li>
            <li>Stok, reçete, SKT ve fire takibi</li>
            <li>Kasa, fatura ve temel raporlar</li>
            <li>Rezervasyon ve müşteri yönetimi</li>
            <li>Vardiya, yetki ve IP kayıtları</li>
          </ul>
          <a href="#demo">Paketi canlı görün <span>→</span></a>
          <small>
            POS, e-fatura ve özel banka entegrasyonları ayrıca
            fiyatlandırılır. Fiyata KDV dahil değildir.
          </small>
        </article>
      </section>

      <section className="faq section" id="sss">
        <div className="sectionHeading faqHeading">
          <span className="kicker">SIK SORULANLAR</span>
          <h2>Karar vermeden önce bilmeniz gerekenler.</h2>
        </div>
        <div className="faqList">
          {faqs.map((faq, index) => (
            <article className={openFaq === index ? "open" : ""} key={faq[0]}>
              <button
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                aria-expanded={openFaq === index}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <b>{faq[0]}</b>
                <i>{openFaq === index ? "−" : "+"}</i>
              </button>
              {openFaq === index && <p>{faq[1]}</p>}
            </article>
          ))}
        </div>
      </section>

      <section className="leadSection" id="demo">
        <div className="leadCopy">
          <span className="kicker light">30 DAKİKALIK CANLI DEMO</span>
          <h2>UÇSER’i kendi restoranınız üzerinden görün.</h2>
          <p>
            İşletme yapınızı konuşalım; masa, sipariş, stok ve kasa akışını size
            özel örnekle gösterelim.
          </p>
          <div className="leadSteps">
            <span>
              <b>01</b> Formu doldurun
            </span>
            <span>
              <b>02</b> Sizi arayalım
            </span>
            <span>
              <b>03</b> Canlı demoyu birlikte yapalım
            </span>
          </div>
        </div>
        <form className="leadForm" onSubmit={handleDemoSubmit}>
          <header>
            <b>Demo talebi oluşturun</b>
            <small>Bilgileriniz doğrudan UÇSER ekibine ulaşır.</small>
          </header>
          <div className="fieldGrid">
            <label>
              <span>Adınız ve soyadınız</span>
              <input
                name="Ad Soyad"
                autoComplete="name"
                placeholder="Ad Soyad"
                maxLength={80}
                required
              />
            </label>
            <label>
              <span>Restoran adı</span>
              <input
                name="Restoran"
                autoComplete="organization"
                placeholder="İşletme adı"
                maxLength={100}
                required
              />
            </label>
            <label>
              <span>Telefon</span>
              <input
                name="Telefon"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="05xx xxx xx xx"
                pattern="[0-9+() -]{7,20}"
                maxLength={20}
                required
              />
            </label>
            <label>
              <span>E-posta</span>
              <input
                name="E-posta"
                type="email"
                autoComplete="email"
                placeholder="ornek@restoran.com"
                maxLength={120}
              />
            </label>
          </div>
          <input
            className="formHoney"
            name="_honey"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <label className="consent">
            <input name="İletişim izni" type="checkbox" value="Onaylandı" required />
            <span>
              Bilgilerimin demo görüşmesi amacıyla kullanılmasını kabul
              ediyorum.
            </span>
          </label>
          <button className="submitButton" disabled={formStatus === "sending"}>
            {formStatus === "sending"
              ? "Gönderiliyor…"
              : "Demo talebini gönder →"}
          </button>
          <small
            className={`formMessage ${formStatus}`}
            role="status"
            aria-live="polite"
          >
            {formStatus === "sent"
              ? "Talebiniz alındı. En kısa sürede sizinle iletişime geçeceğiz."
              : formStatus === "error"
                ? "Gönderim sırasında sorun oluştu. Lütfen tekrar deneyin."
                : "Formu gönderdiğinizde talebiniz e-posta ile iletilir."}
          </small>
        </form>
      </section>

      <footer className="footer">
        <div className="footerTop">
          <a className="brand footerBrand" href="#top">
            <span className="brandMark">U</span>
            <span>
              <b>UÇSER</b>
              <small>Akıllı Restoran Sistemleri</small>
            </span>
          </a>
          <p>Siparişten Kâra, Tek Sistem.</p>
          <nav>
            <a href="#ornekler">Ürün</a>
            <a href="#cozumler">Çözümler</a>
            <a href="#fiyat">Fiyat</a>
            <a href="#demo">Demo</a>
          </nav>
        </div>
        <div className="footerBottom">
          <small>© 2026 UÇSER. Tüm hakları saklıdır.</small>
          <span>Windows · Mobil · Tablet · QR Menü</span>
        </div>
      </footer>
    </main>
  );
}

function CommandCenter() {
  return (
    <div className="commandWrap" aria-label="UÇSER yönetici paneli örneği">
      <div className="commandWindow">
        <aside className="commandNav">
          <b>U</b>
          {["⌂", "▦", "◫", "♨", "◇", "₺"].map((item, index) => (
            <span className={index === 0 ? "active" : ""} key={item}>
              {item}
            </span>
          ))}
        </aside>
        <div className="commandBody">
          <header>
            <div>
              <small>CUMA · 19:42</small>
              <b>İyi akşamlar, Yönetici</b>
            </div>
            <span className="liveBadge">● Canlı</span>
          </header>
          <div className="metricRow">
            <article>
              <small>GÜNLÜK CİRO</small>
              <strong>₺24.680</strong>
              <em>↑ %12,4</em>
            </article>
            <article>
              <small>AKTİF SİPARİŞ</small>
              <strong>12</strong>
              <em>4 hazırlanıyor</em>
            </article>
            <article>
              <small>DOLU MASA</small>
              <strong>18/24</strong>
              <em>%75 doluluk</em>
            </article>
          </div>
          <div className="commandGrid">
            <article className="revenueCard">
              <header>
                <span>
                  <b>Ciro akışı</b>
                  <small>Bugün</small>
                </span>
                <b>₺24.680</b>
              </header>
              <div className="chartArea">
                {[22, 29, 25, 44, 51, 48, 65, 78, 72, 91].map((height, i) => (
                  <i style={{ height: `${height}%` }} key={i} />
                ))}
              </div>
              <footer>
                <span>12:00</span><span>15:00</span><span>18:00</span><span>21:00</span>
              </footer>
            </article>
            <article className="liveOrders">
              <header>
                <b>Canlı siparişler</b>
                <small>12 aktif</small>
              </header>
              {[
                ["Masa 06", "4 ürün", "Hazırlanıyor"],
                ["Masa 11", "3 ürün", "Yeni"],
                ["Masa 03", "6 ürün", "Hazır"],
              ].map((order) => (
                <div key={order[0]}>
                  <i>♨</i>
                  <span><b>{order[0]}</b><small>{order[1]}</small></span>
                  <em>{order[2]}</em>
                </div>
              ))}
            </article>
          </div>
        </div>
      </div>
      <div className="floatingAlert stockAlert">
        <i>!</i>
        <span><small>STOK UYARISI</small><b>Dana köfte 2,1 gün kaldı</b></span>
      </div>
      <div className="floatingAlert orderAlert">
        <i>✓</i>
        <span><small>SİPARİŞ</small><b>Masa 06 mutfağa iletildi</b></span>
      </div>
    </div>
  );
}

function ProductPreview({ mode }: { mode: PreviewMode }) {
  if (mode === "waiter") return <WaiterPreview />;
  if (mode === "kitchen") return <KitchenPreview />;
  return <ManagerPreview />;
}

function ManagerPreview() {
  return (
    <div className="managerPreview">
      <aside>
        <b>U</b>
        {['Genel Bakış', 'Masalar', 'Siparişler', 'Stok', 'Kasa'].map((item, i) => (
          <span className={i === 0 ? 'active' : ''} key={item}><i>{['⌂','▦','◫','◇','₺'][i]}</i>{item}</span>
        ))}
      </aside>
      <section>
        <header><div><small>Genel Bakış</small><h3>Operasyon merkezi</h3></div><button>＋ Yeni işlem</button></header>
        <div className="managerMetrics">
          <article><small>BUGÜNKÜ CİRO</small><b>₺24.680</b><em>↑ %12,4</em></article>
          <article><small>ORTALAMA HESAP</small><b>₺842</b><em>↑ ₺46</em></article>
          <article><small>MASA DÖNÜŞÜ</small><b>2,8×</b><em>Hedefte</em></article>
        </div>
        <div className="managerBottom">
          <article className="tableMap">
            <header><b>Salon durumu</b><small>18 / 24 dolu</small></header>
            <div>{Array.from({ length: 12 }, (_, i) => <span className={i < 8 ? 'busy' : i === 9 ? 'bill' : ''} key={i}>M{i + 1}</span>)}</div>
          </article>
          <article className="riskList">
            <header><b>Stok riskleri</b><small>3 uyarı</small></header>
            {['Dana Köfte', 'Mozzarella', 'Limon'].map((item, i) => <div key={item}><i>{['🥩','🧀','●'][i]}</i><span><b>{item}</b><small>{["2,1 gün", "3,4 gün", "Kritik"][i]}</small></span><em>{[28,45,12][i]}%</em></div>)}
          </article>
        </div>
      </section>
    </div>
  );
}

function WaiterPreview() {
  return (
    <div className="waiterPreview">
      <div className="waiterInfo">
        <span>GARSON CEP</span>
        <h3>Masa 06 siparişi</h3>
        <p>Ürünleri seçin, seçenekleri ekleyin ve siparişi doğrudan mutfağa gönderin.</p>
        <div><b>4</b><small>ürün</small><b>₺1.240</b><small>toplam</small></div>
      </div>
      <div className="phoneFrame">
        <header><span>‹</span><b>Masa 06</b><i>•••</i></header>
        <div className="categoryChips"><b>Tümü</b><span>Ana Yemek</span><span>İçecek</span></div>
        <div className="foodGrid">
          {[
            ['🍔','UÇSER Burger','₺320'],['🥩','Izgara Köfte','₺360'],['🥗','Sezar Salata','₺210'],['🥤','Ev Limonatası','₺95']
          ].map((item, i) => <article className={i === 0 ? 'selected' : ''} key={item[1]}><span>{item[0]}</span><b>{item[1]}</b><small>{item[2]}</small>{i === 0 && <em>2</em>}</article>)}
        </div>
        <footer><span><small>Toplam</small><b>₺1.240</b></span><button>Mutfağa gönder →</button></footer>
      </div>
      <div className="ticketCard"><i>✓</i><span><small>SİPARİŞ ALINDI</small><b>#1052 · 19:42</b></span></div>
    </div>
  );
}

function KitchenPreview() {
  return (
    <div className="kitchenPreview">
      <header><div><span>U</span><b>Mutfak Ekranı</b></div><nav><b>Yeni 4</b><span>Hazırlanıyor 6</span><span>Hazır 2</span></nav><i>● Çevrimiçi</i></header>
      <div className="kitchenBoard">
        {[
          ['#1052','Masa 06','02:14',['2× UÇSER Burger','1× Sezar Salata','1× Limonata'],'new'],
          ['#1050','Masa 11','06:32',['1× Izgara Köfte','2× Ayran','1× Çoban Salata'],'cooking'],
          ['#1048','Masa 03','11:08',['2× Karışık Pizza','2× Kola'],'urgent'],
          ['#1047','Masa 09','12:44',['1× Tiramisu','2× Filtre Kahve'],'ready'],
        ].map((ticket) => <article className={String(ticket[4])} key={String(ticket[0])}><header><span><b>{ticket[0]}</b><small>{ticket[1]}</small></span><em>{ticket[2]}</em></header><ul>{(ticket[3] as string[]).map(item => <li key={item}>{item}</li>)}</ul><button>{ticket[4] === 'ready' ? 'Teslim edildi' : 'Hazırlamaya başla'} →</button></article>)}
      </div>
    </div>
  );
}

function ForecastPanel() {
  return (
    <div className="forecastPanel">
      <header><span><i>✦</i><b>AI Stok Tahmini</b></span><em>CANLI</em></header>
      <div className="forecastSummary"><span><small>14 GÜNLÜK TAHMİN</small><b>3 kritik ürün</b></span><strong>₺24.850<small>önerilen satın alma</small></strong></div>
      <div className="forecastRows">
        {[
          ['Dana Köfte','2,1 gün','18 kg al','28'],
          ['Burger Ekmeği','4,8 gün','60 adet al','52'],
          ['Mozzarella','8,2 gün','Yeterli','78'],
        ].map((row, i) => <div key={row[0]}><i>{['🥩','🍞','🧀'][i]}</i><span><b>{row[0]}</b><small>Stok yeterliliği: {row[1]}</small><em><u style={{ width: `${row[3]}%` }} /></em></span><strong>{row[2]}</strong></div>)}
      </div>
      <footer><span>✦ Cuma yoğunluğu için hesaplandı</span><button>Listeyi görüntüle →</button></footer>
    </div>
  );
}
