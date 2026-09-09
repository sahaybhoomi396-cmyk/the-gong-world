import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.CLOUDINARY_UPLOAD_PRESET || 'unsigned_preset';

    // If Cloudinary credentials are missing, fallback cleanly to local file upload route
    if (!cloudName) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const fs = (await import('fs')).default;
      const path = (await import('path')).default;

      const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
      if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true });
      }

      const safeName = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
      fs.writeFileSync(path.join(uploadsDir, safeName), buffer);

      return NextResponse.json({ success: true, url: `/uploads/${safeName}` });
    }

    // Direct Cloudinary upload
    const uploadData = new FormData();
    uploadData.append('file', file);
    uploadData.append('upload_preset', uploadPreset);

    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: 'POST',
      body: uploadData,
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error?.message || 'Cloudinary upload error');

    return NextResponse.json({ success: true, url: data.secure_url });
  } catch {
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
