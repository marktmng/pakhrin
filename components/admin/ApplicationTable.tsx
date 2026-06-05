"use client";

type Application = {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  status: string;
  createdAt: Date;
  resumeKey: string;
  career: {
    position: string;
  };
};

export default function ApplicationTable({
  applications,
  r2Url,
}: {
  applications: Application[];
  r2Url: string;
}) {
  return (
    <div
      className="
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/[0.03]
      "
    >
      <div
        className="
          grid
          grid-cols-[1.4fr_1.5fr_1.5fr_1fr_1fr_1fr]
          px-6
          py-5
          border-b
          border-white/10
          text-white/50
          uppercase
          tracking-[0.15em]
          text-xs
        "
      >
        <div>Name</div>
        <div>Position</div>
        <div>Email</div>
        <div>Status</div>
        <div>Applied</div>
        <div>Resume</div>
      </div>

      {applications.map(
        (application) => (
          <div
            key={application.id}
            className="
              grid
              grid-cols-[1.4fr_1.5fr_1.5fr_1fr_1fr_1fr]
              px-6
              py-5
              border-b
              border-white/5
              items-center
              hover:bg-white/[0.04]
              transition
            "
          >
            <div>
              <p className="font-medium">
                {application.fullName}
              </p>

              {application.phone && (
                <p className="text-sm text-white/50">
                  {application.phone}
                </p>
              )}
            </div>

            <div>
              {application.career.position}
            </div>

            <div className="text-white/70">
              {application.email}
            </div>

            <div>
              <span
                className="
                  px-3
                  py-1
                  rounded-full
                  text-xs
                  bg-[#b88a2f]/20
                  text-[#b88a2f]
                "
              >
                {application.status}
              </span>
            </div>

            <div className="text-white/60 text-sm">
              {new Intl.DateTimeFormat(
                "en-NZ",
                {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                }
              ).format(
                new Date(
                  application.createdAt
                )
              )}
            </div>

            <div>
              <a
                href={`${r2Url}/${application.resumeKey}`}
                target="_blank"
                rel="noopener noreferrer"
                className="
                    text-[#b88a2f]
                    hover:underline
                    font-medium
                "
                >
                Download CV
                </a>
            </div>
          </div>
        )
      )}

      {applications.length === 0 && (
        <div className="py-20 text-center">
          <h3 className="text-2xl font-bold">
            No applications yet
          </h3>

          <p className="text-white/50 mt-2">
            Applications will appear here.
          </p>
        </div>
      )}
    </div>
  );
}