"use client";

import Link from "next/link";
import { Table, Tag } from "antd";
import { formatDateTime } from "@/lib/utils/format";

export default function ContactsTable({ rows }) {
  const columns = [
    {
      title: "Received",
      dataIndex: "created_at",
      render: (value) => formatDateTime(value),
    },
    {
      title: "Name",
      dataIndex: "full_name",
      render: (value, row) => (
        <Link href={`/admin/contacts/${row.id}`} className="underline underline-offset-2">
          {value}
        </Link>
      ),
    },
    {
      title: "Subject",
      dataIndex: "subject",
      render: (value) => value || "—",
    },
    {
      title: "Email",
      dataIndex: "email",
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (value) => (
        <Tag bordered={false} className="!m-0 !rounded-none !bg-navy/5 !text-navy">
          {value}
        </Tag>
      ),
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={rows}
      pagination={false}
      locale={{ emptyText: "No contact messages yet." }}
    />
  );
}
