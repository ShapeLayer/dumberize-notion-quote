(() => {
  "use strict";

  const installed = Symbol.for("straight-quotes-for-notion");
  if (window[installed]) {
    window[installed].abort();
    delete window[installed];
    return "Straight Quotes for Notion: off";
  }

  const controller = new AbortController();
  window[installed] = controller;
  const listenerOptions = { capture: true, signal: controller.signal };

  const leafSelector = '[data-content-editable-leaf="true"]';
  const smartQuotes = { "'": "‘’", '"': "“”" };
  let composing = false;
  let inserting = false;

  window.addEventListener("compositionstart", () => { composing = true; }, listenerOptions);
  window.addEventListener("compositionend", () => { composing = false; }, listenerOptions);
  window.addEventListener("blur", (event) => {
    if (event.target === window) composing = false;
  }, listenerOptions);

  window.addEventListener("keydown", (event) => {
    if (event.keyCode === 229 || event.ctrlKey || event.metaKey || event.altKey) return;
    insertQuote(event, event.key);
  }, listenerOptions);

  // Some IMEs deliver punctuation as text after committing the syllable.
  window.addEventListener("beforeinput", (event) => {
    if (event.inputType === "insertText") insertQuote(event, event.data);
  }, listenerOptions);

  function insertQuote(event, quote) {
    if (!Object.hasOwn(smartQuotes, quote) || inserting || !event.isTrusted ||
        event.defaultPrevented || !event.cancelable || composing || event.isComposing) return;

    const selection = document.getSelection();
    if (!selection?.rangeCount) return;
    const range = selection.getRangeAt(0);
    const start = range.startContainer instanceof Element
      ? range.startContainer
      : range.startContainer.parentElement;
    const leaf = start?.closest(leafSelector);
    if (!leaf?.isContentEditable || !leaf.closest(".notion-frame") ||
        !leaf.contains(range.endContainer) || !(event.target instanceof HTMLElement) ||
        !event.target.isContentEditable) return;

    const prefix = document.createRange();
    prefix.selectNodeContents(leaf);
    prefix.setEnd(range.startContainer, range.startOffset);
    const offset = prefix.toString().length;
    const selectedLength = range.toString().length;
    const before = leaf.textContent;
    const data = new DataTransfer();
    data.setData("text/plain", quote);

    inserting = true;
    try {
      const paste = new ClipboardEvent("paste", {
        clipboardData: data, bubbles: true, cancelable: true, composed: true
      });
      if (event.target.dispatchEvent(paste)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
    } finally {
      inserting = false;
    }

    // Notion commits paste asynchronously and records smart formatting separately.
    // Only undo when the exact replacement we requested became a smart quote.
    setTimeout(() => {
      if (controller.signal.aborted || composing || !leaf.isConnected || !selection.isCollapsed ||
          !leaf.contains(selection.focusNode)) return;

      const content = leaf.textContent;
      const char = content[offset];
      if (!char || content === before || !smartQuotes[quote].includes(char) ||
          content !== before.slice(0, offset) + char + before.slice(offset + selectedLength)) return;

      prefix.selectNodeContents(leaf);
      prefix.setEnd(selection.focusNode, selection.focusOffset);
      if (prefix.toString().length !== offset + 1) return;

      event.target.dispatchEvent(new KeyboardEvent("keydown", {
        key: "z",
        code: "KeyZ",
        keyCode: 90,
        ctrlKey: !/Mac/.test(navigator.platform),
        metaKey: /Mac/.test(navigator.platform),
        bubbles: true,
        cancelable: true,
        composed: true
      }));
    }, 0);
  }
  return "Straight Quotes for Notion: on";
})();
