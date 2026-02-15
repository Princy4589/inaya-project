const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/send-email", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    // Configuration Yahoo pour princyandrianantenaina@yahoo.com
    const transporter = nodemailer.createTransport({
      service: "yahoo",
      auth: {
        user: "princyandrianantenaina@yahoo.com",
        pass: "stfyaljvpbgfwoeq",
      },
    });

    // Contenu de l'email
    const mailOptions = {
      // L'adresse authentifiée reste l'expéditeur technique
      from: "Inaya Design <princyandrianantenaina@yahoo.com>",
      to: "maisonarenah@yahoo.fr",
      cc: "princyandrianantenaina@yahoo.com",
      // Quand tu cliques sur "Répondre" dans ta boîte mail,
      // la réponse partira vers l'email saisi dans le formulaire
      replyTo: email,
      subject: "Nouveau message du site Inaya Design",
      text: `
Nom : ${name}
Email : ${email}
Message :
${message}
`,
    };

    console.log(
      `Envoi d'un email à ${mailOptions.to} (cc: ${mailOptions.cc}) pour ${name} <${email}>`
    );

    await transporter.sendMail(mailOptions);

    res.json({ success: true });
  } catch (err) {
    console.error("Erreur lors de l'envoi de l'email :", err);
    res.json({ success: false });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Serveur backend actif sur le port", PORT);
});
