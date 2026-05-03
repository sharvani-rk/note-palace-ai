import AppLayout from "@/components/AppLayout";
import UploadPdfs from "./UploadPdfs";

export const ImageUpdate = () => <UploadPdfs category="image" title="Image Update" accept="image/*" />;
export const VideoNotes = () => <UploadPdfs category="video" title="Video to Notes" accept="video/*" />;

export default function PlaceholderModule({ title, desc }: { title: string; desc: string }) {
  return (
    <AppLayout>
      <div className="px-6 py-12 container mx-auto max-w-3xl text-center">
        <h1 className="font-heading text-3xl font-bold mb-3">{title}</h1>
        <p className="text-muted-foreground">{desc}</p>
      </div>
    </AppLayout>
  );
}
