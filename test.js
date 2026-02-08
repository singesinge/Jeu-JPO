<script>
(() => {
  const stats = {
        poursuiteEtudes: 80,
    insertionPro: 20
  };

    const jobs = [
    "Développeur web",
    "UI/UX designer",
    "Community manager",
    "Webdesigner",
    "Chargé de communication",
    "Chef de projet digital"
    ];

    const root = document.currentScript.parentElement;
    if (root.querySelector(".mmi-square-outcomes")) return;

    const wrap = document.createElement("section");
    wrap.className = "mmi-square-outcomes";
    wrap.innerHTML = `
    <div class="mmi-o__screen">
        <div class="mmi-o__title">Après un BUT MMI</div>

        <div class="mmi-o__block">
            <div class="mmi-o__row">
                <span class="mmi-o__label">Poursuite d’études</span>
                <span class="mmi-o__pct">${stats.poursuiteEtudes}%</span>
            </div>
            <div class="mmi-o__bar">
                <div class="mmi-o__fill" style="width:${stats.poursuiteEtudes}%"></div>
            </div>

            <div class="mmi-o__row" style="margin-top:10px">
                <span class="mmi-o__label">Insertion pro</span>
                <span class="mmi-o__pct">${stats.insertionPro}%</span>
            </div>
            <div class="mmi-o__bar">
                <div class="mmi-o__fill" style="width:${stats.insertionPro}%"></div>
            </div>
        </div>

        <div class="mmi-o__flow">
            <div class="mmi-o__pill">Études</div>
            <div class="mmi-o__arrow">/</div>
            <div class="mmi-o__pill">Emploi</div>
        </div>

        <div class="mmi-o__jobs">
            ${jobs.map(j => `<span class="mmi-o__tag">${j}</span>`).join("")}
        </div>
    </div>
    `;

    const style = document.createElement("style");
    style.textContent = `
    .mmi-square-outcomes{
        display:flex;
    justify-content:center;
    margin: 12px auto;
    font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
    }
    .mmi-o__screen{
        width: 260px;
    aspect-ratio: 1 / 1;
    background: linear-gradient(180deg, #5d36ff 0%, #3c22d6 100%);
    border-radius: 16px;
    padding: 14px;
    color: #fff;
    border: 2px solid rgba(255,255,255,.25);
    box-shadow: 6px 6px 0 #111;
    display:flex;
    flex-direction:column;
    }
    .mmi-o__title{
        font - weight: 900;
    font-size: 14px;
    letter-spacing: .4px;
    margin-bottom: 10px;
    text-align:center;
    }
    .mmi-o__block{
        background: rgba(255,255,255,.12);
    border: 2px solid rgba(255,255,255,.3);
    border-radius: 12px;
    padding: 10px;
    }
    .mmi-o__row{
        display:flex;
    justify-content:space-between;
    align-items:center;
    font-size: 12px;
    font-weight: 800;
    margin-bottom: 6px;
    gap: 10px;
    }
    .mmi-o__label{letter - spacing: .2px; }
    .mmi-o__pct{opacity:.95; white-space:nowrap; }
    .mmi-o__bar{
        height: 12px;
    border-radius: 999px;
    background: rgba(10,8,40,.55);
    border: 2px solid rgba(255,255,255,.35);
    overflow:hidden;
    }
    .mmi-o__fill{
        height: 100%;
    border-radius: 999px;
    background:
    repeating-linear-gradient(
    135deg,
    #ffe600 0px,
    #ffe600 10px,
    rgba(255,255,255,.25) 10px,
    rgba(255,255,255,.25) 20px
    );
    }
    .mmi-o__flow{
        margin - top: 10px;
    display:flex;
    align-items:center;
    justify-content:center;
    gap: 8px;
    font-weight: 900;
    font-size: 12px;
    letter-spacing: .2px;
    opacity:.95;
    }
    .mmi-o__pill{
        padding: 6px 10px;
    border-radius: 999px;
    background: rgba(255,255,255,.12);
    border: 2px solid rgba(255,255,255,.3);
    box-shadow: inset 0 -2px 0 rgba(0,0,0,.18);
    }
    .mmi-o__arrow{
        color: #ffe600;
    text-shadow: 0 2px 0 rgba(0,0,0,.25);
    font-size: 14px;
    line-height: 1;
    }
    .mmi-o__jobs{
        margin - top: 10px;
    display:flex;
    flex-wrap:wrap;
    gap: 6px;
    justify-content:center;
    align-content:flex-start;
    flex: 1;
    }
    .mmi-o__tag{
        font - size: 11px;
    font-weight: 800;
    padding: 6px 8px;
    border-radius: 999px;
    background: rgba(255,230,0,.95);
    color: #2c1b8f;
    border: 2px solid rgba(0,0,0,.20);
    box-shadow: 2px 2px 0 rgba(0,0,0,.18);
    white-space: nowrap;
    }
    `;

    root.appendChild(style);
    root.appendChild(wrap);
})();
</script>