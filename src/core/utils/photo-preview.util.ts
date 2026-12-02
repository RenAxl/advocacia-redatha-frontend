export class PhotoUrlRegistry {
  private urls = new Set<string>();

  create(photo: Blob): string | undefined {
    if (!photo.size) return undefined;
    const url = URL.createObjectURL(photo);
    this.urls.add(url);
    return url;
  }

  clear(): void {
    this.urls.forEach((url) => URL.revokeObjectURL(url));
    this.urls.clear();
  }
}
