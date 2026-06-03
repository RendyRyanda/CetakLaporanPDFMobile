import * as Print from "expo-print";
import * as Sharing from "expo-sharing";

export const generateReportPDF = async (isiLaporan) => {
  const html = `
    <html>
      <body>
        <h1>LAPORAN HARIAN</h1>

        <p>
          ${isiLaporan}
        </p>

        <br/>

        <p>
          Dicetak pada :
          ${new Date().toLocaleString()}
        </p>
      </body>
    </html>
  `;

  const { uri } = await Print.printToFileAsync({
    html,
  });

  await Sharing.shareAsync(uri);
};
