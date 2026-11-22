"use client";

import Link from "next/link";
import { Table, Tag } from "antd";
import { formatDateTime } from "@/lib/utils/format";
import { getServiceBySlug } from "@/lib/data/services";

function serviceLabel(slug) {
  return getServiceBySlug(slug)?.name || slug;
}

export default function QuotesTable({ rows }) {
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
        <Link href={`/admin/quotes/${row.id}`} className="underline underline-offset-2">
          {value}
        </Link>
      ),
    },
    {
      title: "Service",
      dataIndex: "service_type",
      render: (value) => serviceLabel(value),
    },
    {
      title: "Area",
      dataIndex: "property_address",
      ellipsis: true,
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
      locale={{ emptyText: "No quote requests yet." }}
    />
  );
}
