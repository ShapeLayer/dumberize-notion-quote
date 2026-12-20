# dumberize-quote-notion

[한국어](README-ko.md)

Keeps straight quotes (`'`, `"`) from automatically turning into smart quotes (`‘’`, `“”`) when you type in Notion.

## Getting Started

```sh
git clone "<repository-URL>" dumberize-notion-quote
cd dumberize-notion-quote
```

### Browser

1. Open `chrome://extensions`, `edge://extensions`, or the equivalent extension settings page in your browser.
2. Turn on **Developer mode** and select **Load unpacked**.
3. Select the [extension](extension) folder in the cloned repository. The extension is enabled on installation. Reload any Notion tabs that are already open.

#### Enable, disable, or remove

| Action | Steps |
| --- | --- |
| Enable | On the extension management page, turn on **Straight Quotes for Notion**, then reload any open Notion tabs. |
| Disable | Turn off the same switch, then reload any open Notion tabs. The extension stays installed so you can turn it back on later. |
| Re-enable | Turn the switch back on and reload the Notion tab. |
| Remove | Select **Remove** on the extension card, confirm, then reload any open Notion tabs. If you installed it in both Chrome and Edge, remove it from each browser. |

After updating the cloned source, click **Reload** on the extension card, then reload the Notion tab. The extension runs on the Notion domains listed in the [manifest](./extension/manifest.json).

### Notion for Windows

1. In the Notion app, choose **View → Toggle Developer Tools** or press **Ctrl+Shift+I**.
2. In DevTools, select **Sources → Snippets → New snippet**.
3. Name the snippet, for example **Straight Quotes for Notion**. Copy the entire contents of [straight-quotes.js](./extension/straight-quotes.js) from the cloned repository, paste them into the snippet editor, and press **Ctrl+S** to save.

#### Enable, disable, or remove

| Action | Steps |
| --- | --- |
| Enable | Open the saved snippet and press **Ctrl+Enter** to run it. The DevTools console displays `Straight Quotes for Notion: on`. |
| Disable | In the same Notion window, run the snippet again with **Ctrl+Enter**. The console displays `Straight Quotes for Notion: off`. If you're unsure whether it's enabled, press **Ctrl+Shift+R** in Notion to reload the page and disable it. |
| Re-enable | With the snippet disabled, press **Ctrl+Enter** to run it. Check that the console displays `Straight Quotes for Notion: on`, then return to the Notion editor. |
| Remove | Disable the snippet first if it is running. Under **Sources → Snippets**, right-click the saved snippet and select **Remove**. If you ran it in multiple Notion windows, reload the other windows to stop it there as well. |

The snippet applies to the current page in the Notion window where you run it. It stays active when you close DevTools. Run it again after reloading the page or restarting the app. If you installed an earlier version, reload the Notion window, replace the saved snippet with the contents of the new file, and save it.
