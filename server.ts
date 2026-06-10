import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Keep a cached transporter reference to avoid generating account on every request
let cachedTransporter: any = null;

async function getMailTransporter() {
  if (cachedTransporter) return cachedTransporter;
  
  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (host && port && user && pass) {
    console.log('[mail] Using SMTP server credentials:', host);
    cachedTransporter = nodemailer.createTransport({
      host: host,
      port: parseInt(port, 10),
      secure: parseInt(port, 10) === 465,
      auth: {
        user: user,
        pass: pass,
      },
    });
  } else {
    console.log('[mail] SMTP credentials missing. Registering temporary ethereal developer test mailbox...');
    try {
      const testAccount = await nodemailer.createTestAccount();
      console.log('[mail] Generated Ethereal Test Credentials:');
      console.log(`  User: ${testAccount.user}`);
      console.log(`  Pass: ${testAccount.pass}`);
      cachedTransporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
      // Patch cachedTransporter to output URL
      const originalSend = cachedTransporter.sendMail.bind(cachedTransporter);
      cachedTransporter.sendMail = async (options: any) => {
        const info = await originalSend(options);
        const previewUrl = nodemailer.getTestMessageUrl(info);
        if (previewUrl) {
          console.log('\n=============================================================');
          console.log('📩 [dev] Email dispatched to Ethereal developer mailbox!');
          console.log(`🔗 VIEW ACTIVE EMAIL HTML PREVIEW: ${previewUrl}`);
          console.log('=============================================================\n');
          (info as any).testUrl = previewUrl;
        }
        return info;
      };
    } catch (err) {
      console.error('[mail] Failed to create Ethereal account, falling back to console:', err);
      cachedTransporter = {
        sendMail: async (options: any) => {
          console.log('\n=================== SMTP CONSOLE PREVIEW =====================');
          console.log(`FROM: ${options.from}`);
          console.log(`TO: ${options.to}`);
          console.log(`SUBJECT: ${options.subject}`);
          console.log(`BODY:\n${options.text}`);
          console.log('==============================================================\n');
          return { messageId: 'console-fallback-id', testUrl: null };
        }
      };
    }
  }
  return cachedTransporter;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API router setup before Vite middleware
  app.post('/api/order', async (req, res) => {
    try {
      const { customerDetails, cartItems, orderId, total, subtotal, taxes, securityOrderFee } = req.body;

      if (!customerDetails || !customerDetails.contact) {
        return res.status(400).json({ error: 'Missing customer contact information.' });
      }

      if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
        return res.status(400).json({ error: 'Cart is empty.' });
      }

      const merchantEmail = process.env.MERCHANT_EMAIL || 'eaglestack8@gmail.com';
      const senderEmail = process.env.EMAIL_FROM || '"Eagle Stack Château" <no-reply@eaglestack.com>';

      // Generate HTML list of wines
      const wineRows = cartItems.map((item: any) => {
        const itemTotal = item.wine.price * item.quantity;
        return `
          <tr style="border-bottom: 1px solid #1c1c1f;">
            <td style="padding: 12px 8px; color: #FFFFFF; font-family: sans-serif; font-size: 13px;">
              <strong style="color: #D4AF37;">${item.wine.name}</strong><br />
              <span style="font-size: 11px; color: #a1a1aa; font-family: monospace;">${item.wine.vintage} Vintage • ${item.wine.volume}</span>
            </td>
            <td style="padding: 12px 8px; text-align: center; color: #f4f4f5; font-family: monospace; font-size: 13px;">
              ${item.quantity}
            </td>
            <td style="padding: 12px 8px; text-align: right; color: #f4f4f5; font-family: monospace; font-size: 13px;">
              ₹${item.wine.price.toLocaleString()}
            </td>
            <td style="padding: 12px 8px; text-align: right; color: #D4AF37; font-family: monospace; font-size: 13px; font-weight: bold;">
              ₹${itemTotal.toLocaleString()}
            </td>
          </tr>
        `;
      }).join('');

      const emailSubject = `[Eagle Stack Château Order] Premium Release Confirmation - ${orderId}`;

      const emailHtml = `
        <div style="background-color: #000000; color: #f3f4f6; font-family: sans-serif; padding: 40px 20px; max-width: 600px; margin: 0 auto; border: 1px solid #D4AF37; border-radius: 8px;">
          <!-- Header -->
          <div style="text-align: center; border-bottom: 1px solid #D4AF37; padding-bottom: 24px; margin-bottom: 30px;">
            <span style="font-family: monospace; font-size: 11px; letter-spacing: 3px; color: #D4AF37; text-transform: uppercase;">PRIVATE PATRON COLLECTION</span>
            <h1 style="color: #ffffff; font-weight: 300; font-size: 26px; margin: 10px 0 0 0; letter-spacing: 1px;">CHÂTEAU ORDER LOGGED</h1>
          </div>

          <!-- Description -->
          <p style="font-size: 14px; color: #e4e4e7; line-height: 1.6; font-weight: 300;">
            A prestigious order has been logged for configuration. Below are the registered patron details and requested vintage reserve masterpieces.
          </p>

          <!-- Patron Identity Details -->
          <div style="background-color: #0c0c0e; border: 1px solid #1e1e24; border-radius: 6px; padding: 18px; margin: 24px 0;">
            <h3 style="color: #D4AF37; font-size: 12px; font-family: monospace; letter-spacing: 1.5px; text-transform: uppercase; margin-top: 0; margin-bottom: 14px; border-bottom: 1px solid #1c1c1f; padding-bottom: 6px;">PATRON CONFIGURATION</h3>
            <table style="width: 100%; font-size: 13px; border-collapse: collapse;">
              <tr>
                <td style="padding: 4px 0; color: #71717a; width: 120px; font-family: monospace;">ORDER KEY:</td>
                <td style="padding: 4px 0; color: #ffffff; font-weight: bold; font-family: monospace; letter-spacing: 0.5px;">${orderId}</td>
              </tr>
              <tr>
                <td style="padding: 4px 0; color: #71717a; font-family: monospace;">CONTACT INFO:</td>
                <td style="padding: 4px 0; color: #ffffff; font-weight: bold;">${customerDetails.contact}</td>
              </tr>
              <tr>
                <td style="padding: 4px 0; color: #71717a; font-family: monospace;">DELIVERY DEST:</td>
                <td style="padding: 4px 0; color: #ffffff;">${customerDetails.address || '<span style="color: #52525b; font-style: italic;">No address provided (Private Cellar Pick-up Vault)</span>'}</td>
              </tr>
            </table>
          </div>

          <!-- Secured Bottlings List -->
          <h3 style="color: #D4AF37; font-size: 12px; font-family: monospace; letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 10px;">SECURED BOTTLINGS</h3>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <thead>
              <tr style="border-bottom: 2px solid #D4AF37; text-align: left;">
                <th style="padding: 8px; color: #D4AF37; font-family: monospace; font-size: 11px; text-transform: uppercase;">Vintage / Item</th>
                <th style="padding: 8px; color: #D4AF37; font-family: monospace; font-size: 11px; text-transform: uppercase; text-align: center; width: 60px;">Qty</th>
                <th style="padding: 8px; color: #D4AF37; font-family: monospace; font-size: 11px; text-transform: uppercase; text-align: right; width: 90px;">Price</th>
                <th style="padding: 8px; color: #D4AF37; font-family: monospace; font-size: 11px; text-transform: uppercase; text-align: right; width: 100px;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${wineRows}
            </tbody>
          </table>

          <!-- Pricing breakdowns -->
          <div style="border-top: 1px solid #1c1c1f; padding-top: 16px; width: 260px; margin-left: auto; font-size: 12px; font-family: monospace; color: #a1a1aa;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
              <span>CELLAR SUB-TOTAL:</span>
              <span style="color: #ffffff;">₹${subtotal.toLocaleString()}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
              <span>LUXURY HARMONY TAX:</span>
              <span style="color: #ffffff;">₹${taxes.toLocaleString()}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px; border-bottom: 1px solid #1c1c1f; padding-bottom: 8px;">
              <span>CLIMATE CUSTODY FEE:</span>
              <span style="color: #ffffff;">₹${(securityOrderFee || 0).toLocaleString()}</span>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 14px; font-weight: bold; color: #D4AF37;">
              <span>GRAND TOTAL:</span>
              <span>₹${total.toLocaleString()}</span>
            </div>
          </div>

          <!-- Footer of mail -->
          <div style="text-align: center; border-top: 1px solid #1e1e24; margin-top: 40px; padding-top: 20px; font-size: 10px; color: #71717a; font-family: monospace;">
            <p style="margin: 0 0 8px 0; color: #D4AF37; letter-spacing: 1px;">EAGLE STACK CHÂTEAU PRIVATE RESERVE</p>
            <p style="margin: 0;">This email serves as an official ledger record of elite oenological acquisition.</p>
          </div>
        </div>
      `;

      // Helper Text version
      const emailText = `
        EAGLE STACK CHÂTEAU - PRIVATE RESERVE ORDER
        ====================================================
        ORDER KEY: ${orderId}

        PATRON FILE & COORDINATES
        -------------------------
        Contact Number / Email: ${customerDetails.contact}
        Delivery Address: ${customerDetails.address || 'None provided (Private Cellar Pick-up)'}

        SECURED BOTTLINGS
        -----------------
        ${cartItems.map((item: any) => `* ${item.wine.name} (${item.wine.vintage}, ${item.wine.volume}) - Qty: ${item.quantity} x ₹${item.wine.price.toLocaleString()} = ₹ ${(item.wine.price * item.quantity).toLocaleString()}`).join('\n')}

        VALUATIONS
        ----------
        Subtotal: ₹${subtotal.toLocaleString()}
        Luxury Tax (8%): ₹${taxes.toLocaleString()}
        Climate Custody: ₹${(securityOrderFee || 0).toLocaleString()}
        Grand Total: ₹${total.toLocaleString()}
        ====================================================
        Eagle Stack Château Private Reserves - Secure Courier Logged.
      `;

      const transporter = await getMailTransporter();
      const mailOptions = {
        from: senderEmail,
        to: merchantEmail,
        subject: emailSubject,
        text: emailText,
        html: emailHtml,
      };

      const info = await transporter.sendMail(mailOptions);
      console.log(`[mail] Order email logged and sent successfully: ${info.messageId}`);
      
      res.json({ 
        success: true, 
        messageId: info.messageId, 
        testUrl: (info as any).testUrl || null 
      });
    } catch (error: any) {
      console.error('[api] Error sending order email:', error);
      res.status(500).json({ error: 'Failed to dispatch order email.', details: error.message });
    }
  });

  // Integration with Vite
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const port = 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log('---------------------------------------------------------');
    console.log(`🍷 EAGLE STACK CHÂTEAU SERVER LIVE ON http://localhost:${port}`);
    console.log('---------------------------------------------------------');
  });
}

startServer();
