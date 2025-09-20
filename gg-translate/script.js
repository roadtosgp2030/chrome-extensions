console.log('Hello from script.js');

window.addEventListener('keydown', event => {
  if (event.key === 'Escape' && event.shiftKey) {
    document.querySelector('textarea')?.focus();
  }

  if (event.key === 'Delete' && event.shiftKey) {
    const textarea = document.querySelector('textarea');
    if (!textarea) return;
    textarea.focus();
    textarea.setSelectionRange(0, textarea.value.length);
  }

  if (event.key === 'r' && event.altKey) {
    document.querySelector('.AxqVh .xMmqsf .m0Qfkd .VfPpkd-Bz112c-RLmnJb').click();
  }
});
