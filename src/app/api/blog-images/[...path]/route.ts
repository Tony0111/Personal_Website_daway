import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs';

const CONTENT_DIR = path.join(process.cwd(), 'content', 'posts');

const MIME_TYPES: Record<string, string> = {
  // Images
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  // Videos
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.ogg': 'video/ogg',
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const pathSegments = (await params).path;
  const filePath = path.join(CONTENT_DIR, ...pathSegments);

  // 安全检查：确保路径不会逃逸出 content/posts 目录
  const resolvedPath = path.resolve(filePath);
  const resolvedContentDir = path.resolve(CONTENT_DIR);
  if (!resolvedPath.startsWith(resolvedContentDir)) {
    return new NextResponse('Forbidden', { status: 403 });
  }

  try {
    const fileBuffer = fs.readFileSync(resolvedPath);
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch {
    return new NextResponse('Not Found', { status: 404 });
  }
}
