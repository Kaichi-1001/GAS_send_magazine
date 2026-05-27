const ss = SpreadsheetApp.getActiveSpreadsheet();

function setupEnvironment() {
    // スプレッドシートの作成など、環境設定を行うために最初に一回だけ呼び出す関数
    const createSheet = (name, headers) => {
        let sheet = ss.getSheetByName(name);
        if (!sheet) ss.insertSheet(name);
        sheet.clear();
        sheet.appendRow(headers);
    }

    createSheet('顧客リスト', ['名前', 'メールアドレス', '会社名', '送信ステータス']);
}