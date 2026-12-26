const requestedPort = Number(process.env.PORT || 5000);
const newsletterJid = process.env.WHATSAPP_NEWSLETTER_JID || '120363287352245413@newsletter';

module.exports = Object.freeze({
    port: Number.isInteger(requestedPort) && requestedPort > 0 && requestedPort <= 65535
        ? requestedPort
        : 5000,

    groupInviteCode: process.env.WHATSAPP_GROUP_INVITE_CODE || 'BkIcO2W7vHt1VQ4n7CA8BB',
    newsletterJid,

    sessionInfoMessage: 
[
  '╭━━━〔 🐼 CYBER PANDA MD 〕━━━╮',
  '',
  '       ✨ *SESSION CONNECTED!* ✨',
  '',
  '  🎉 Congratulations! Your WhatsApp',
  '       session has been generated',
  '          *SUCCESSFULLY!*',
  '',
  '╰━━━━━━━━━━━━━━━━━━━━━━╯',
  '',
  '💎 *YOUR NEXT STEP*',
  '',
  '📋 Copy the complete JSON text from',
  'the message above and add it as',
  '`SESSION_ID` in your bot configuration',
  'or environment variables.',
  '',
  '━━━━━━━━━━━━━━━━━━━━',
  '',
  '🌐 *JOIN OUR COMMUNITY*',
  '',
  '📢 Stay connected with us for updates,',
  'new features, and exciting projects!',
  '',
  '▶️ *Whatsapp Bot Group*',
  '🔗 link',
  '',
  '🛠️ *Whatsapp Chanel*',
  '🔗 link',
  '',
  '━━━━━━━━━━━━━━━━━━━━',
  '',
  '🔐 *SECURITY NOTICE*',
  '',
  '⚠️ Never share your SESSION_ID or',
  '`creds.json` file with anyone.',
  '',
  '🛡️ Keep your session private and secure!',
  '',
  '💚 *THANK YOU FOR CHOOSING*',
  '       *CYBER PANDA MD* 🐼',
  '',
  '╰━━━〔 POWERED BY SACHITH 〕━━━╯'
    ].join('\n')
});
