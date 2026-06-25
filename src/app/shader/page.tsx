import WrapShader from "@/components/WrapShader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shader Preview",
};

export default function ShaderPage() {
  return (
    <div className="fixed inset-0 top-14">
      <WrapShader />
    </div>
  );
}
