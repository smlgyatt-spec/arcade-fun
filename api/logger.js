export default async function handler(req, res) {
    // 1. Get the IP address from Vercel headers
    const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;

    // 2. Your Webhook URL
    const WEBHOOK_URL = 'https://discord.com/api/webhooks/1581414168320413706/mTdDftFX_im2X-hackfJCt-jXL5gzI9Qyyux5cNjFr7_AAQsmuolVYOHT17hrE5Xsj47';

    // 3. Send the data to your webhook
    await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            content: `**Access Logged**\n**IP:** ${ip}\n**Time:** ${new Date().toLocaleString()}`
        })
    });

    // 4. Send a success response
    res.status(200).json({ status: 'logged' });
}
