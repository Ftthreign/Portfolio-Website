/**
 * Visitor Webhook Analytics Tracker (ES Module)
 */

export function initWebhook() {
  const webhookURL =
    "https://discord.com/api/webhooks/1397127516392525886/B44Z7Ykdc9gD7PSx0vlz4OaEIY_QEfKXCvaNJlYzjK9zpL7cII7g5pngDuyReu3F-e25";

  const now = new Date();
  const todayKey = now.toISOString().split("T")[0];
  const visitTime = now.toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta",
  });
  const userAgent = navigator.userAgent;
  const currentURL = window.location.href;
  const referrer = document.referrer || "Langsung / No Referrer";

  // Local storage daily tracking
  let visitorData = JSON.parse(localStorage.getItem("visitorData")) || {};
  visitorData[todayKey] = (visitorData[todayKey] || 0) + 1;
  localStorage.setItem("visitorData", JSON.stringify(visitorData));

  const todayVisitorCount = visitorData[todayKey];

  // Device detection
  const isMobile = /Mobi|Android/i.test(userAgent);
  const isTablet = /Tablet|iPad/i.test(userAgent);
  const deviceType = isTablet
    ? "📱 Tablet"
    : isMobile
      ? "📱 Mobile"
      : "💻 Desktop";

  // Load geolocation metrics via free provider
  fetch("https://ipapi.co/json/")
    .then((res) => res.json())
    .then((data) => {
      const city = data.city || "Tidak diketahui";
      const country = data.country_name || "Tidak diketahui";
      const ip = data.ip || "Tidak diketahui";

      const message = {
        embeds: [
          {
            title: "Pengunjung Baru Terdeteksi!",
            color: 0x6366f1,
            fields: [
              { name: "Waktu Kunjungan", value: visitTime },
              { name: "Lokasi", value: `${city}, ${country}` },
              { name: "IP Address", value: ip },
              { name: "Total Hari Ini", value: `${todayVisitorCount}x` },
              { name: "Device", value: deviceType },
              { name: "URL Dibuka", value: currentURL },
              { name: "Referrer", value: referrer },
              {
                name: "User Agent",
                value: userAgent.slice(0, 100) + "...",
              },
            ],
            footer: {
              text: "Tracking Otomatis oleh Portofolio Anda",
            },
            timestamp: new Date().toISOString(),
          },
        ],
      };

      fetch(webhookURL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(message),
      });
    })
    .catch((error) => {
      console.error("Failed to load geoanalytics tracker data:", error);
    });
}
