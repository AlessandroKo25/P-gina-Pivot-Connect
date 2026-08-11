document.addEventListener('DOMContentLoaded', () => {
  const channelChecks = document.querySelectorAll('.channel-check');
  const shopifyCheck = document.getElementById('shopify-check');
  const shopifyOptions = document.getElementById('shopify-options');
  const pickpackCheck = document.getElementById('pickpack-check');
  const cancelacionesCheck = document.getElementById('cancelaciones-check');
  const totalDisplay = document.getElementById('total-display');
  const channelsCountText = document.getElementById('channels-count-text');

  const btnMinus = document.getElementById('btn-minus-branch');
  const btnPlus = document.getElementById('btn-plus-branch');
  const branchDisplay = document.getElementById('branch-count-display');

  let extraBranches = 0;

  function updateCalculator() {
    let totalUF = 0;
    let selectedChannels = 0;

    channelChecks.forEach(input => {
      if (input.checked) {
        selectedChannels++;
        totalUF += parseFloat(input.value);
      }
    });

    if (shopifyCheck.checked) {
      shopifyOptions.classList.add('active');
      totalUF += extraBranches * 0.5;
    } else {
      shopifyOptions.classList.remove('active');
      extraBranches = 0;
      branchDisplay.textContent = extraBranches;
    }

    if (pickpackCheck.checked) {
      totalUF += 1 + (0.5 * selectedChannels);
    }

    if (cancelacionesCheck.checked) {
      totalUF += 1 + (2 * selectedChannels);
    }

    const formattedTotal = Number.isInteger(totalUF) ? totalUF : totalUF.toFixed(1);
    totalDisplay.innerHTML = `${formattedTotal} UF <span class="tax">+ IVA / mes</span>`;

    channelsCountText.textContent = `${selectedChannels} canal${selectedChannels !== 1 ? 'es' : ''} seleccionado${selectedChannels !== 1 ? 's' : ''}`;
  }

  if (btnMinus && btnPlus) {
    btnMinus.addEventListener('click', () => {
      if (extraBranches > 0) {
        extraBranches--;
        branchDisplay.textContent = extraBranches;
        updateCalculator();
      }
    });

    btnPlus.addEventListener('click', () => {
      extraBranches++;
      branchDisplay.textContent = extraBranches;
      updateCalculator();
    });
  }

  channelChecks.forEach(chk => chk.addEventListener('change', updateCalculator));
  pickpackCheck.addEventListener('change', updateCalculator);
  cancelacionesCheck.addEventListener('change', updateCalculator);

  updateCalculator();
});