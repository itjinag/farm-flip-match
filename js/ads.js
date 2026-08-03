/**
 * 激励视频广告封装
 * - 浏览器/本地：模拟播放（可联调 UI）
 * - 接入真广告时：设置 window.FarmAdBridge.showRewarded(placement) 返回 Promise<boolean>
 */
const FarmAds = (() => {
  const PLACEMENTS = {
    extra_moves: {
      id: 'extra_moves',
      title: '看完广告继续挑战',
      rewardLabel: '+5 步数',
      dailyLimit: 8,
    },
    stamina: {
      id: 'stamina',
      title: '看完广告恢复体力',
      rewardLabel: '+1 体力',
      dailyLimit: 5,
    },
    free_coins: {
      id: 'free_coins',
      title: '看完广告领取金币',
      rewardLabel: '+40 金币',
      dailyLimit: 5,
    },
  };

  const MOCK_MS = 2200;
  let busy = false;

  function todayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  function ensureDaily(save) {
    if (!save.adDaily || save.adDaily.date !== todayKey()) {
      save.adDaily = { date: todayKey(), extra_moves: 0, stamina: 0, free_coins: 0 };
    }
    return save.adDaily;
  }

  function remaining(save, placementId) {
    const cfg = PLACEMENTS[placementId];
    if (!cfg) return 0;
    const daily = ensureDaily(save);
    return Math.max(0, cfg.dailyLimit - (daily[placementId] || 0));
  }

  function canShow(save, placementId) {
    return remaining(save, placementId) > 0 && !busy;
  }

  function markUsed(save, placementId) {
    const daily = ensureDaily(save);
    daily[placementId] = (daily[placementId] || 0) + 1;
  }

  function getOverlay() {
    let el = document.getElementById('adWatchOverlay');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'adWatchOverlay';
    el.className = 'ad-watch-overlay';
    el.innerHTML =
      '<div class="ad-watch-card">' +
      '<div class="ad-watch-badge">AD</div>' +
      '<div class="ad-watch-title" id="adWatchTitle">广告播放中</div>' +
      '<div class="ad-watch-reward" id="adWatchReward"></div>' +
      '<div class="ad-watch-bar"><i id="adWatchBar"></i></div>' +
      '<div class="ad-watch-tip" id="adWatchTip">观看完整广告即可领取奖励</div>' +
      '<button type="button" class="btn btn-ghost ad-watch-skip" id="adWatchSkip" hidden>关闭</button>' +
      '</div>';
    document.body.appendChild(el);
    return el;
  }

  function mockPlay(placement) {
    return new Promise((resolve) => {
      const overlay = getOverlay();
      const bar = document.getElementById('adWatchBar');
      const skip = document.getElementById('adWatchSkip');
      const title = document.getElementById('adWatchTitle');
      const reward = document.getElementById('adWatchReward');
      const tip = document.getElementById('adWatchTip');
      title.textContent = placement.title;
      reward.textContent = '奖励：' + placement.rewardLabel;
      tip.textContent = '观看完整广告即可领取奖励';
      skip.hidden = true;
      bar.style.width = '0%';
      overlay.classList.add('show');

      const start = Date.now();
      let done = false;
      const tick = setInterval(() => {
        const p = Math.min(1, (Date.now() - start) / MOCK_MS);
        bar.style.width = (p * 100).toFixed(1) + '%';
        if (p >= 1 && !done) {
          done = true;
          clearInterval(tick);
          tip.textContent = '领取成功！';
          setTimeout(() => {
            overlay.classList.remove('show');
            resolve(true);
          }, 280);
        }
      }, 40);

      skip.onclick = () => {
        if (done) return;
        done = true;
        clearInterval(tick);
        overlay.classList.remove('show');
        resolve(false);
      };
    });
  }

  /**
   * @param {string} placementId
   * @param {object} save 存档（用于日限）
   * @param {(save:object)=>void} [persist] 写档回调
   * @returns {Promise<{ok:boolean, reason?:string}>}
   */
  async function showRewarded(placementId, save, persist) {
    const placement = PLACEMENTS[placementId];
    if (!placement) return { ok: false, reason: 'unknown' };
    if (busy) return { ok: false, reason: 'busy' };
    if (!canShow(save, placementId)) return { ok: false, reason: 'limit' };

    busy = true;
    let rewarded = false;
    try {
      if (typeof window.FarmAdBridge === 'object' && typeof window.FarmAdBridge.showRewarded === 'function') {
        rewarded = !!(await window.FarmAdBridge.showRewarded(placementId));
      } else {
        rewarded = await mockPlay(placement);
      }
      if (rewarded) {
        markUsed(save, placementId);
        if (typeof persist === 'function') persist(save);
      }
      return { ok: rewarded, reason: rewarded ? 'ok' : 'closed' };
    } catch (e) {
      console.warn('[FarmAds]', e);
      return { ok: false, reason: 'error' };
    } finally {
      busy = false;
    }
  }

  function labelForButton(save, placementId, baseText) {
    const left = remaining(save, placementId);
    if (left <= 0) return baseText + '（今日已达上限）';
    return baseText + '（今日剩' + left + '次）';
  }

  return {
    PLACEMENTS,
    showRewarded,
    canShow,
    remaining,
    labelForButton,
    ensureDaily,
  };
})();
