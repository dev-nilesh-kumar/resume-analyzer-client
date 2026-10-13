const Logo = () => {
  return (
    <div className="flex items-center gap-2.5 text-(--primary-text) font-extrabold text-xl">
        <span
        data-dc-tpl="7"
        style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: "rgb(14, 124, 102)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
        }}
        >
        <svg
            data-dc-tpl="8"
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path data-dc-tpl="9" d="M5 12.5l4.5 4.5L19 7.5"></path>
        </svg>
        </span>
        <span>
            ResumeLens
        </span>
    </div>
  );
};

export default Logo;
