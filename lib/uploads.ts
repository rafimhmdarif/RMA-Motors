import { randomUUID } from "crypto";
import { mkdir, unlink, writeFile } from "fs/promises";
import path from "path";
import { del, put } from "@vercel/blob";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

export const MAX_PHOTOS = 4;
export const MAX_PHOTO_BYTES = 3 * 1024 * 1024;
// Vercel membatasi ukuran request ke fungsi server sekitar 4,5 MB.
export const MAX_TOTAL_BYTES = 4 * 1024 * 1024;

export type PreparedPhoto = { buffer: Buffer; ext: "jpg" | "png" | "webp" };

const MIME: Record<PreparedPhoto["ext"], string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

// Jenis file dicek dari isi file (magic bytes), bukan dari nama atau
// tipe yang dikirim browser, karena keduanya bisa dipalsukan.
function detectExtension(buf: Buffer): PreparedPhoto["ext"] | null {
  if (buf.length > 12 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "jpg";
  }
  const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length > 8 && buf.subarray(0, 8).equals(pngSignature)) return "png";
  if (
    buf.length > 12 &&
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "webp";
  }
  return null;
}

export async function preparePhotos(
  entries: FormDataEntryValue[],
): Promise<{ photos: PreparedPhoto[]; error: string | null }> {
  const files = entries.filter(
    (entry): entry is File => entry instanceof File && entry.size > 0,
  );

  const total = files.reduce((sum, file) => sum + file.size, 0);
  if (total > MAX_TOTAL_BYTES) {
    return {
      photos: [],
      error:
        "Total ukuran foto maksimal 4 MB per simpan. Unggah sebagian dulu, sisanya bisa ditambahkan lewat Edit.",
    };
  }

  const photos: PreparedPhoto[] = [];
  for (const file of files) {
    if (file.size > MAX_PHOTO_BYTES) {
      return { photos: [], error: `Foto "${file.name}" lebih dari 3 MB.` };
    }
    const buffer = Buffer.from(await file.arrayBuffer());
    const ext = detectExtension(buffer);
    if (!ext) {
      return {
        photos: [],
        error: `Foto "${file.name}" harus berformat JPG, PNG, atau WebP.`,
      };
    }
    photos.push({ buffer, ext });
  }
  return { photos, error: null };
}

// Jika BLOB_READ_WRITE_TOKEN ada (di Vercel), foto disimpan di Vercel Blob.
// Jika tidak ada (di laptop), foto disimpan di folder public/uploads.
export async function savePhoto(photo: PreparedPhoto) {
  const fileName = `${randomUUID()}.${photo.ext}`;

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const blob = await put(`cars/${fileName}`, photo.buffer, {
      access: "public",
      contentType: MIME[photo.ext],
    });
    return blob.url;
  }

  await mkdir(UPLOAD_DIR, { recursive: true });
  await writeFile(path.join(UPLOAD_DIR, fileName), photo.buffer);
  return `/uploads/${fileName}`;
}

export async function deletePhotoFile(url: string) {
  try {
    if (url.startsWith("https://") && url.includes(".blob.vercel-storage.com/")) {
      await del(url);
      return;
    }
    if (url.startsWith("/uploads/")) {
      // basename mencegah path seperti ../../ keluar dari folder uploads.
      await unlink(path.join(UPLOAD_DIR, path.basename(url)));
    }
  } catch {
    // file sudah tidak ada, abaikan
  }
}
