    const toast = document.getElementById("toast");
    const showToast = (msg) => {
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(showToast.timer);
      showToast.timer = setTimeout(() => toast.classList.remove("show"), 1400);
    };

    document.querySelectorAll(".js-click").forEach((item) => {
      item.addEventListener("click", () => {
        const name = item.getAttribute("data-name") || "按钮";
        showToast(`你点击了：${name}`);
      });
    });

    document.querySelectorAll(".js-select").forEach((item) => {
      item.addEventListener("click", () => {
        document.querySelectorAll(".js-select").forEach((row) => row.classList.remove("active"));
        item.classList.add("active");
      });
    });
