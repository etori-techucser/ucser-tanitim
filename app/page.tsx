"use client";
import { type FormEvent, useState } from "react";
const features = [
  [
    "▦",
    "Masa & Garson",
    "Salon planı, QR menü, garson cep uygulaması ve canlı masa hesapları.",
  ],
  [
    "♨",
    "Mutfak KDS",
    "Siparişleri yeni, hazırlanıyor, hazır ve teslim edildi aşamalarında izleyin.",
  ],
  [
    "✦",
    "Akıllı Stok",
    "Yapay zekâ tahmini, reçeteli hammadde, SKT, fire ve otomatik satın alma.",
  ],
  [
    "₺",
    "Kasa & Finans",
    "POS aktarımı, vardiya kasası, bölünmüş hesap, fatura ve kârlılık analizi.",
  ],
  [
    "◎",
    "Güvenlik",
    "IP kayıtları, ayrıntılı yetkiler ve şüpheli işlem uyarıları.",
  ],
  [
    "♧",
    "Müşteri CRM",
    "Rezervasyon, bekleme listesi, kampanyalar ve WhatsApp bildirimleri.",
  ],
];
const modules = [
  "QR masa menüsü",
  "Garson mobil uygulaması",
  "Mutfak ekranı",
  "Rezervasyon",
  "Müşteri takibi",
  "Ürün & alerjen",
  "Reçete maliyeti",
  "Akıllı stok",
  "Son kullanma tarihi",
  "Fire & israf",
  "Tedarikçi yönetimi",
  "Kasa kapanışı",
  "Personel vardiyası",
  "Çoklu şube",
  "Hijyen kayıtları",
  "Fatura & POS",
];
export default function Home() {
  const [faq, setFaq] = useState(0);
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

      if (!response.ok) throw new Error("Başvuru gönderilemedi");
      const result = (await response.json()) as { success?: boolean | string };
      if (result.success !== true && result.success !== "true") {
        throw new Error("Başvuru gönderilemedi");
      }

      form.reset();
      setFormStatus("sent");
    } catch {
      setFormStatus("error");
    }
  }
  return (
    <main>
      <nav className="nav">
        <a className="logo" href="#">
          <span>U</span>
          <div>
            <b>UÇSER</b>
            <small>Akıllı Restoran Sistemleri</small>
          </div>
        </a>
        <div>
          <a href="#ozellikler">Özellikler</a>
          <a href="#nasil">Nasıl çalışır?</a>
          <a href="#moduller">Modüller</a>
          <a href="#fiyat">Fiyat</a>
          <a href="#sss">SSS</a>
        </div>
        <a className="navCta" href="#demo">
          Demo iste →
        </a>
      </nav>
      <section className="hero">
        <div className="heroGlow" />
        <div className="heroCopy">
          <div className="eyebrow">
            <i /> Restoranınızın yeni işletim sistemi
          </div>
          <h1>
            Restoranınızın
            <br />
            <em>kontrol merkezi.</em>
          </h1>
          <p>
            Masa ve garson uygulamasından mutfak ekranına; reçeteli stoktan
            kasa, personel ve müşteri takibine kadar tüm restoran operasyonunu
            tek merkezden yönetin. Daha hızlı servis, daha az israf ve
            ölçülebilir kârlılık için tasarlandı.
          </p>
          <div className="heroActions">
            <a href="#demo">
              Ücretsiz demo iste <b>→</b>
            </a>
            <a href="#ozellikler">Sistemi keşfet ↓</a>
          </div>
          <div className="trust">
            <span>✓ Kurulumu kolay</span>
            <span>✓ Mobil & Windows uyumlu</span>
            <span>✓ İnternetsiz çalışır</span>
          </div>
        </div>
        <DashboardMock />
      </section>
      <section className="logos">
        <span>Her ölçekte işletme için</span>
        <b>RESTORAN</b>
        <b>KAFE</b>
        <b>PASTANE</b>
        <b>OTEL</b>
        <b>ÇOKLU ŞUBE</b>
      </section>
      <section className="intro" id="ozellikler">
        <div>
          <small>TEK SİSTEM. TAM KONTROL.</small>
          <h2>
            Servisten stoğa,
            <br />
            her şey birbiriyle konuşur.
          </h2>
        </div>
        <p>
          UÇSER ön salon, mutfak ve arka ofisi gerçek zamanlı bağlar. Sipariş
          girildiği anda mutfak haberdar olur, stok güncellenir ve hesap
          otomatik oluşur.
        </p>
      </section>
      <section className="featureGrid">
        {features.map((f, i) => (
          <article key={f[1]} className={i === 2 ? "featured" : ""}>
            <span>{f[0]}</span>
            <small>0{i + 1}</small>
            <h3>{f[1]}</h3>
            <p>{f[2]}</p>
            <a href="#demo">Daha fazlası ↗</a>
          </article>
        ))}
      </section>
      <section className="flow" id="nasil">
        <div className="flowVisual">
          <div className="phone">
            <header>
              <b>Garson Cep</b>
              <i>● Çevrimiçi</i>
            </header>
            <h4>Masa 05</h4>
            <div className="foodBtns">
              <button>
                🍔<b>Smash</b>
                <em>2</em>
              </button>
              <button>
                🍕<b>Pizza</b>
              </button>
              <button>
                🥤<b>İçecek</b>
                <em>1</em>
              </button>
              <button>
                🥗<b>Salata</b>
              </button>
            </div>
            <footer>
              <span>
                Toplam <b>₺690</b>
              </span>
              <button>Mutfağa gönder →</button>
            </footer>
          </div>
          <div className="pulse p1">1</div>
          <div className="pulse p2">2</div>
          <div className="pulse p3">3</div>
        </div>
        <div className="flowCopy">
          <small>SİPARİŞTEN TESLİMATA</small>
          <h2>Üç adımda kusursuz servis.</h2>
          {[
            [
              "01",
              "Garson siparişi alır",
              "Masa ve ürünler cep uygulamasından saniyeler içinde seçilir.",
            ],
            [
              "02",
              "Mutfak anında görür",
              "Sipariş doğru istasyona ve dijital sıra numarasına düşer.",
            ],
            [
              "03",
              "Stok ve hesap güncellenir",
              "Hammaddeler azalır, masa hesabı oluşur, yönetici sonucu izler.",
            ],
          ].map((x) => (
            <div className="step" key={x[0]}>
              <b>{x[0]}</b>
              <div>
                <h3>{x[1]}</h3>
                <p>{x[2]}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="numbers">
        <div>
          <strong>%32</strong>
          <span>Daha hızlı sipariş akışı</span>
        </div>
        <div>
          <strong>%18</strong>
          <span>Daha az stok israfı</span>
        </div>
        <div>
          <strong>7/24</strong>
          <span>Canlı işletme görünürlüğü</span>
        </div>
        <div>
          <strong>1</strong>
          <span>Tüm operasyon için sistem</span>
        </div>
      </section>
      <section className="modules" id="moduller">
        <small>İHTİYACINIZ OLAN HER ŞEY</small>
        <h2>
          Bugünün restoranı için
          <br />
          <em>eksiksiz araç seti.</em>
        </h2>
        <div>
          {modules.map((m, i) => (
            <span key={m}>
              <i>{String(i + 1).padStart(2, "0")}</i>
              {m}
              <b>✓</b>
            </span>
          ))}
        </div>
      </section>
      <section className="intelligence">
        <div>
          <small>UÇSER AI</small>
          <h2>
            Sadece göstermez.
            <br />
            <em>Önceden düşünür.</em>
          </h2>
          <p>
            Satış hızını analiz eder, stokların ne zaman biteceğini tahmin eder,
            satın alma listesini hazırlar ve son kullanma riski olan ürünleri
            size bildirir.
          </p>
          <ul>
            <li>14 günlük stok ihtiyacı tahmini</li>
            <li>Otomatik tedarik ve maliyet planı</li>
            <li>Şüpheli işlem ve fire uyarıları</li>
          </ul>
          <a href="#demo">Akıllı özellikleri keşfet →</a>
        </div>
        <div className="aiCard">
          <header>
            <span>✦ AI Stok Tahmini</span>
            <i>CANLI</i>
          </header>
          {[
            ["Dana Köfte", "2,1 gün", "+18 kg"],
            ["Burger Ekmeği", "4,8 gün", "+60 adet"],
            ["Mozzarella", "8,2 gün", "Yeterli"],
          ].map((x, i) => (
            <div className="aiRow" key={x[0]}>
              <span>{["🥩", "🍞", "🧀"][i]}</span>
              <div>
                <b>{x[0]}</b>
                <small>Stok yeterliliği: {x[1]}</small>
                <i>
                  <em style={{ width: `${25 + i * 27}%` }} />
                </i>
              </div>
              <strong>{x[2]}</strong>
            </div>
          ))}
          <footer>
            <span>Tahmini satın alma</span>
            <b>₺24.850</b>
          </footer>
        </div>
      </section>
      <section className="security">
        <div>
          <small>GÜVENLİK & DENETİM</small>
          <h2>
            Kimin, ne zaman,
            <br />
            ne yaptığını bilin.
          </h2>
          <p>
            Personel yetkilerinden IP kayıtlarına, iptal ve indirimlerden kasa
            farklarına kadar her kritik hareket izlenir.
          </p>
        </div>
        <div className="logCard">
          <header>
            <b>Canlı işlem kayıtları</b>
            <span>● Güvenli</span>
          </header>
          {[
            ["AY", "Ahmet Yılmaz", "Sipariş onayladı", "192.168.1.24"],
            ["MK", "Mehmet Kaya", "Stok değiştirdi", "192.168.1.31"],
            ["ED", "Elif Demir", "İndirim istedi", "192.168.1.42"],
          ].map((x) => (
            <div key={x[1]}>
              <i>{x[0]}</i>
              <span>
                <b>{x[1]}</b>
                <small>{x[2]}</small>
              </span>
              <code>{x[3]}</code>
            </div>
          ))}
        </div>
      </section>
      <section className="pricing" id="fiyat">
        <div className="pricingIntro">
          <small>ŞEFFAF FİYATLANDIRMA</small>
          <h2>
            Restoranınızı tek yatırımla
            <br /> dijitalleştirin.
          </h2>
          <p>
            Başlangıç paketi, tek şubeli restoran ve kafelerin günlük
            operasyonunu eksiksiz yönetebilmesi için hazırlandı. Gizli modül
            ücreti olmadan temel kurulum, eğitim ve işletmenize özel ayarlar
            birlikte sunulur.
          </p>
          <div className="priceAssurance">
            <span>✓ Tek seferlik kurulum</span>
            <span>✓ İşletmeye özel yapılandırma</span>
            <span>✓ Başlangıç eğitimi</span>
            <span>✓ Verileriniz size ait</span>
          </div>
        </div>
        <article className="priceCard">
          <header>
            <div>
              <small>UÇSER BAŞLANGIÇ</small>
              <h3>Tek Şube Paketi</h3>
            </div>
            <span>En çok tercih edilen</span>
          </header>
          <div className="price">
            <strong>7.000</strong>
            <div>
              <b>TL</b>
              <small>tek seferlik</small>
            </div>
          </div>
          <p>
            Bir restoran veya kafe için lisans, kurulum ve başlangıç desteği.
          </p>
          <ul>
            <li>Masa, sipariş ve garson mobil uygulaması</li>
            <li>Mutfak ekranı ve dijital sıra sistemi</li>
            <li>Ürün, stok, reçete, SKT ve fire takibi</li>
            <li>Kasa, hesap, fatura ve temel raporlar</li>
            <li>Rezervasyon, müşteri ve kampanya yönetimi</li>
            <li>Personel, vardiya, yetki ve IP kayıtları</li>
            <li>Windows, tablet ve telefon kullanımı</li>
            <li>Kurulum ve başlangıç kullanıcı eğitimi</li>
          </ul>
          <a href="#demo">7.000 TL paket için görüşelim →</a>
          <small className="priceNote">
            POS cihazı, e-fatura, WhatsApp Business ve özel banka
            entegrasyonları ayrıca fiyatlandırılır. Fiyata KDV dahil değildir.
          </small>
        </article>
      </section>
      <section className="packageCompare">
        <div>
          <small>İHTİYACINIZ BÜYÜRSE</small>
          <h2>İşletmenizle birlikte büyür.</h2>
        </div>
        <article>
          <span>01</span>
          <h3>Başlangıç</h3>
          <p>Tek şube, temel restoran operasyonu ve hızlı kurulum.</p>
          <b>7.000 TL</b>
        </article>
        <article>
          <span>02</span>
          <h3>Profesyonel</h3>
          <p>Gelişmiş maliyet, tedarikçi, otomasyon ve özel entegrasyonlar.</p>
          <b>İhtiyaca özel</b>
        </article>
        <article>
          <span>03</span>
          <h3>Çoklu Şube</h3>
          <p>Merkezi yönetim, şube karşılaştırması ve ortak müşteri sistemi.</p>
          <b>Teklif alın</b>
        </article>
      </section>
      <section className="faq" id="sss">
        <div>
          <small>SIK SORULANLAR</small>
          <h2>Merak ettikleriniz.</h2>
          <p>
            Başka bir sorunuz mu var? Demo görüşmesinde tüm ayrıntıları birlikte
            planlayabiliriz.
          </p>
        </div>
        <div>
          {[
            [
              "7.000 TL fiyata neler dahil?",
              "Tek şube lisansı, kurulum, masa ve ürün tanımları için başlangıç yapılandırması, yönetici ve garson ekranları ile temel kullanıcı eğitimi dahildir.",
            ],
            [
              "UÇSER hangi cihazlarda çalışır?",
              "Windows bilgisayar, tablet ve telefonlarda çalışır. Garson ekranı mobil kullanıma özel hazırlanmıştır.",
            ],
            [
              "İnternet kesilirse siparişler kaybolur mu?",
              "Hayır. İşlemler cihazda güvenli kuyruğa alınır ve bağlantı geldiğinde otomatik eşitlenir.",
            ],
            [
              "Mevcut POS cihazımla bağlanabilir mi?",
              "Desteklenen POS sağlayıcısının entegrasyon bilgileriyle tutar otomatik olarak cihaza aktarılabilir.",
            ],
            [
              "Birden fazla şubeyi yönetebilir miyim?",
              "Evet. Şubelerin ciro, stok riski ve operasyon durumları tek merkezden izlenebilir.",
            ],
          ].map((x, i) => (
            <article
              className={faq === i ? "open" : ""}
              onClick={() => setFaq(i)}
              key={x[0]}
            >
              <header>
                <b>{x[0]}</b>
                <span>{faq === i ? "−" : "＋"}</span>
              </header>
              {faq === i && <p>{x[1]}</p>}
            </article>
          ))}
        </div>
      </section>
      <section className="cta" id="demo">
        <div>
          <small>RESTORANINIZI GELECEĞE TAŞIYIN</small>
          <h2>
            Daha hızlı servis.
            <br />
            Daha akıllı işletme.
          </h2>
          <p>UÇSER'i işletmenize özel canlı demoda keşfedin.</p>
        </div>
        <form onSubmit={handleDemoSubmit}>
          <input
            name="Ad Soyad"
            autoComplete="name"
            placeholder="Adınız ve soyadınız"
            maxLength={80}
            required
          />
          <input
            name="Restoran"
            autoComplete="organization"
            placeholder="Restoran adı"
            maxLength={100}
            required
          />
          <input
            name="Telefon"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="Telefon numarası"
            pattern="[0-9+() -]{7,20}"
            maxLength={20}
            required
          />
          <input
            name="E-posta"
            type="email"
            autoComplete="email"
            placeholder="E-posta adresi"
            maxLength={120}
          />
          <input
            className="formHoney"
            name="_honey"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <label className="formConsent">
            <input name="İletişim izni" type="checkbox" value="Onaylandı" required />
            <span>
              Bilgilerimin demo görüşmesi amacıyla kullanılmasını kabul
              ediyorum.
            </span>
          </label>
          <button disabled={formStatus === "sending"}>
            {formStatus === "sending"
              ? "Gönderiliyor…"
              : "Demo talebi gönder →"}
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
                : "Talebiniz doğrudan UÇSER ekibine iletilir."}
          </small>
        </form>
      </section>
      <footer className="footer">
        <a className="logo">
          <span>U</span>
          <div>
            <b>UÇSER</b>
            <small>Akıllı Restoran Sistemleri</small>
          </div>
        </a>
        <p>Siparişten Kâra, Tek Sistem.</p>
        <div>
          <a href="#ozellikler">Özellikler</a>
          <a href="#moduller">Modüller</a>
          <a href="#sss">SSS</a>
        </div>
        <small>© 2026 UÇSER. Tüm hakları saklıdır.</small>
      </footer>
    </main>
  );
}
function DashboardMock() {
  return (
    <div className="dashWrap">
      <div className="dash">
        <aside>
          <div className="miniLogo">U</div>
          {["⌂", "▦", "◫", "♨", "□", "✦", "₺"].map((x, i) => (
            <i className={i === 0 ? "on" : ""} key={i}>
              {x}
            </i>
          ))}
        </aside>
        <section>
          <header>
            <div>
              <small>18 Temmuz · Cumartesi</small>
              <h3>Genel Bakış</h3>
            </div>
            <span>＋ Yeni ürün</span>
          </header>
          <div className="metricMock">
            <article>
              <small>BUGÜNKÜ CİRO</small>
              <b>₺18.450</b>
              <em>↑ %12,4</em>
            </article>
            <article>
              <small>AKTİF SİPARİŞ</small>
              <b>8</b>
              <em>3 yeni</em>
            </article>
            <article>
              <small>DOLU MASA</small>
              <b>7 / 12</b>
              <em>Salon & teras</em>
            </article>
          </div>
          <div className="mockGrid">
            <article>
              <small>CANLI AKIŞ</small>
              <h4>Yeni siparişler</h4>
              {[
                ["S-1052", "Masa 05", "₺690"],
                ["S-1051", "Masa 08", "₺1.240"],
              ].map((x) => (
                <div key={x[0]}>
                  <span>
                    <b>{x[0]}</b>
                    <small>{x[1]}</small>
                  </span>
                  <strong>{x[2]}</strong>
                  <button>Onayla</button>
                </div>
              ))}
            </article>
            <article>
              <small>STOK DURUMU</small>
              <h4>Kritik ürünler</h4>
              {[
                ["🍰", "Tiramisu", "5 kaldı"],
                ["🥗", "Sezar Salata", "7 kaldı"],
              ].map((x) => (
                <div key={x[1]}>
                  <i>{x[0]}</i>
                  <span>
                    <b>{x[1]}</b>
                    <small>{x[2]}</small>
                  </span>
                </div>
              ))}
            </article>
          </div>
        </section>
      </div>
      <span className="floatTag t1">✦ AI stok tahmini hazır</span>
      <span className="floatTag t2">✓ Sipariş onaylandı</span>
    </div>
  );
}
