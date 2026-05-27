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

function sendEmailToCustomers() {
    const sheet = ss.getSheetByName('顧客リスト');
    const range = sheet.getDataRange();
    const data = range.getValues();

    const ui = SpreadsheetApp.getUi();
    const response = ui.alert(
        '確認',
        '全ての顧客にメールを送信しますか？',
        ui.ButtonSet.YES_NO
    );
    if (response !== ui.Button.YES) {
        ui.alert('キャンセルしました。');
        return;
    }

    const sendEmail = (name, address, company, status) => {
        if (status === '送信済み') return '送信済み';

        const subject = `【重要】個別面談システムのご案内`;
        let body = `${company}\n`;
        body += `${name}様\n`;
        body += `\n`;
        body += `いつもお世話になっております。\n`;
        body += `自動一斉送信ツールのテストメールです。\n`;

        try {
            MailApp.sendEmail(address, subject, body);
            return '送信済み';
            Utilities.sleep(1000);
        } catch (error) {
            console.error(`メールの送信に失敗しました: ${error}`);
            return 'エラー';
        }

    }

    for (let i = 1; i < data.length; i++) {
        const row = data[i];
        const status = sendEmail(row[0], row[1], row[2], row[3]);
        data[i][3] = status; // 送信ステータスを更新
    }
    range.setValues(data);
}