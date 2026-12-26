const targetDate = new Date("2027-01-01T15:30:00+03:00");

function pad(value) {
  return String(Math.max(0, value)).padStart(2, "0");
}

function updateCountdown() {
  const remaining = targetDate.getTime() - Date.now();
  const totalSeconds = Math.max(0, Math.floor(remaining / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  document.getElementById("days").textContent = pad(days);
  document.getElementById("hours").textContent = pad(hours);
  document.getElementById("minutes").textContent = pad(minutes);
  document.getElementById("seconds").textContent = pad(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

document.getElementById("copyButton").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    showToast("تم نسخ رابط الدعوة");
  } catch {
    showToast("تعذر نسخ الرابط");
  }
});

document.getElementById("shareButton").addEventListener("click", async () => {
  const shareData = {
    title: "دعوة عقد قران - لؤي",
    text: "نتشرف بدعوتكم لحضور عقد قران لؤي خليفة حسن حميدة",
    url: window.location.href,
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (error) {
      if (error.name !== "AbortError") showToast("تعذر مشاركة الدعوة");
    }
  } else {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("تم نسخ رابط الدعوة للمشاركة");
    } catch {
      showToast("تعذر نسخ الرابط");
    }
  }
});

document.getElementById("printButton").addEventListener("click", () => {
  window.print();
});
