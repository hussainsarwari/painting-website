"use client";

import { Button, Input, Upload, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";

async function uploadFile(file) {
  const body = new FormData();
  body.append("file", file);
  const res = await fetch("/api/admin/upload", { method: "POST", body });
  const data = await res.json();
  if (!data.ok) throw new Error(data.error || "Upload failed");
  return data.url;
}

export default function ImageField({ value, onChange }) {
  return (
    <div className="space-y-2">
      <Input
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder="https://… or /uploads/…"
      />
      <Upload
        accept="image/*"
        showUploadList={false}
        customRequest={async ({ file, onSuccess, onError }) => {
          try {
            const url = await uploadFile(file);
            onChange?.(url);
            message.success("Image uploaded");
            onSuccess?.(url);
          } catch (error) {
            message.error(error.message);
            onError?.(error);
          }
        }}
      >
        <Button icon={<UploadOutlined />}>Upload image</Button>
      </Upload>
      {value ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className="h-28 w-full max-w-md rounded-lg object-cover" />
      ) : null}
    </div>
  );
}
