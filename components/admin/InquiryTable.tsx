"use client";

import {
    Eye,
    Mail,
    Phone,
    Trash2,
    User,
    X,
} from "lucide-react";
import { useEffect, useState } from "react";

type Inquiry = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  description: string;
  status: string;
  createdAt: string;
};

export default function InquiryTable() {
  const [inquiries, setInquiries] =
    useState<Inquiry[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [selectedInquiry, setSelectedInquiry] =
    useState<Inquiry | null>(null);

  const [deletingId, setDeletingId] =
    useState<string | null>(null);

  const [viewingId, setViewingId] =
    useState<string | null>(null);

  useEffect(() => {
    const fetchInquiries =
      async () => {
        try {
          const response =
            await fetch(
              "/api/admin/inquiries"
            );

          const data =
            await response.json();

          setInquiries(data);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };

    fetchInquiries();
  }, []);

    const handleDelete = async (
        inquiryId: string
    ) => {
        const confirmed =
        window.confirm(
            "Delete this inquiry?"
        );

        if (!confirmed) return;

        try {
        setDeletingId(inquiryId);

        const response =
            await fetch(
            `/api/admin/inquiries/${inquiryId}`,
            {
                method: "DELETE",
            }
            );

        if (!response.ok) {
            throw new Error();
        }

      setInquiries((prev) =>
        prev.filter(
          (item) =>
            item.id !== inquiryId
        )
      );

      if (
        selectedInquiry?.id === inquiryId
      ) {
        setSelectedInquiry(null);
      }
    } catch (error) {
      console.error(error);

      alert(
        "Unable to delete inquiry."
      );
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-white/[0.03]
          p-10
          text-center
        "
      >
        <p className="text-white/50">
          Loading inquiries...
        </p>
      </div>
    );
  }

  if (inquiries.length === 0) {
    return (
      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-white/[0.03]
          p-10
          text-center
        "
      >
        <p className="text-white/50">
          No inquiries yet.
        </p>
      </div>
    );
  }

  const handleViewInquiry = async (
  inquiry: Inquiry
) => {
  setSelectedInquiry(inquiry);

  if (
    inquiry.status === "NEW" ||
    inquiry.status === "New"
  ) {
    try {
      setViewingId(inquiry.id);

      const response =
        await fetch(
          `/api/admin/inquiries/${inquiry.id}`,
          {
            method: "PATCH",
          }
        );

      if (response.ok) {
        setInquiries((prev) =>
          prev.map((item) =>
            item.id === inquiry.id
              ? {
                  ...item,
                  status: "VIEWED",
                }
              : item
          )
        );

        setSelectedInquiry({
          ...inquiry,
          status: "VIEWED",
        });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setViewingId(null);
    }
  }
};

  return (
    <>
      <div
        className="
          overflow-hidden
          rounded-3xl
          border
          border-white/10
          bg-white/[0.03]
        "
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-6 py-5 text-left text-xs uppercase tracking-[0.2em] text-white/40">
                  Name
                </th>

                <th className="px-6 py-5 text-left text-xs uppercase tracking-[0.2em] text-white/40">
                  Contact
                </th>

                <th className="px-6 py-5 text-left text-xs uppercase tracking-[0.2em] text-white/40">
                  Status
                </th>

                <th className="px-6 py-5 text-left text-xs uppercase tracking-[0.2em] text-white/40">
                  Date
                </th>

                <th className="px-6 py-5 text-right text-xs uppercase tracking-[0.2em] text-white/40">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {inquiries.map(
                (inquiry) => (
                  <tr
                    key={inquiry.id}
                    onClick={() =>
                        handleViewInquiry(inquiry)
                    }
                    className="
                        cursor-pointer
                        border-b
                        border-white/5
                        transition
                        hover:bg-white/[0.05]
                    "
                    >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <User
                          size={16}
                          className="text-[#B5892D]"
                        />

                        <p className="font-medium text-white">
                          {
                            inquiry.firstName
                          }{" "}
                          {
                            inquiry.lastName
                          }
                        </p>
                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-white/70">
                          <Mail size={14} />

                          <span className="text-sm">
                            {
                              inquiry.email
                            }
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-white/70">
                          <Phone
                            size={14}
                          />

                          <span className="text-sm">
                            {
                              inquiry.phone
                            }
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-5">
                        <span
                            className={`rounded-full px-4 py-2 text-xs font-medium ${
                            inquiry.status === "VIEWED"
                                ? "bg-green-500/15 text-green-400"
                                : "bg-[#B5892D]/15 text-[#B5892D]"
                            }`}
                        >
                            {inquiry.status}
                        </span>
                        </td>

                    <td className="px-6 py-5 text-sm text-white/60">
                      {new Date(
                        inquiry.createdAt
                      ).toLocaleDateString()}
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex justify-end gap-2">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                handleViewInquiry(inquiry);
                            }}
                          className="
                            rounded-xl
                            border
                            border-white/10
                            p-2
                            text-white/70
                            transition
                            hover:bg-white/5
                            hover:text-white
                          "
                        >
                          <Eye size={16} />
                        </button>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(inquiry.id);
                            }}
                          disabled={
                            deletingId ===
                            inquiry.id
                          }
                          className="
                            rounded-xl
                            border
                            border-red-500/20
                            p-2
                            text-red-400
                            transition
                            hover:bg-red-500/10
                          "
                        >
                          <Trash2
                            size={16}
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedInquiry && (
        <div
          className="
            fixed
            inset-0
            z-[100]
            flex
            items-center
            justify-center
            bg-black/70
            p-6
          "
        >
          <div
            className="
              w-full
              max-w-3xl
              rounded-3xl
              border
              border-white/10
              bg-[#191814]
              p-8
            "
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-white">
                Inquiry Details
              </h2>

              <button
                onClick={() =>
                  setSelectedInquiry(
                    null
                  )
                }
                className="text-white/60"
              >
                <X size={22} />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <p className="mb-1 text-xs uppercase tracking-[0.2em] text-white/40">
                  Name
                </p>

                <p className="text-white">
                  {
                    selectedInquiry.firstName
                  }{" "}
                  {
                    selectedInquiry.lastName
                  }
                </p>
              </div>

              <div>
                <p className="mb-1 text-xs uppercase tracking-[0.2em] text-white/40">
                  Email
                </p>

                <p className="text-white">
                  {
                    selectedInquiry.email
                  }
                </p>
              </div>

              <div>
                <p className="mb-1 text-xs uppercase tracking-[0.2em] text-white/40">
                  Phone
                </p>

                <p className="text-white">
                  {
                    selectedInquiry.phone
                  }
                </p>
              </div>

              <div>
                <p className="mb-1 text-xs uppercase tracking-[0.2em] text-white/40">
                  Message
                </p>

                <div
                  className="
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/[0.03]
                    p-5
                  "
                >
                  <p className="whitespace-pre-wrap text-white/80">
                    {
                      selectedInquiry.description
                    }
                  </p>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() =>
                    handleDelete(
                      selectedInquiry.id
                    )
                  }
                  className="
                    rounded-xl
                    bg-red-500/10
                    px-5
                    py-3
                    text-sm
                    font-medium
                    text-red-400
                  "
                >
                  Delete Inquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}