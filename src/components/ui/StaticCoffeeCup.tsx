interface StaticCoffeeCupProps {
    className?: string;
}

export function StaticCoffeeCup({ className = "" }: StaticCoffeeCupProps) {
    return (
        <svg
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={className}
        >
            <ellipse
                cx="100"
                cy="106"
                rx="76"
                ry="64"
                fill="var(--bg-surface)"
                stroke="var(--border-control)"
                strokeWidth="2"
            />
            <ellipse
                cx="100"
                cy="104"
                rx="54"
                ry="44"
                fill="none"
                stroke="var(--border-subtle)"
                strokeWidth="1.5"
            />
            <path
                d="M148 88 C172 86, 174 116, 148 116"
                stroke="var(--bg-surface)"
                strokeWidth="12"
                strokeLinecap="round"
                fill="none"
            />
            <path
                d="M148 88 C172 86, 174 116, 148 116"
                stroke="var(--border-control)"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
            />
            <circle
                cx="100"
                cy="100"
                r="50"
                fill="var(--bg-surface)"
                stroke="var(--border-control)"
                strokeWidth="2"
            />
            <circle
                cx="100"
                cy="100"
                r="42"
                fill="var(--bg-base)"
                stroke="var(--border-subtle)"
                strokeWidth="1.5"
            />
            <circle cx="100" cy="100" r="37" fill="var(--text-primary)" />
            <circle
                cx="100"
                cy="106"
                r="66"
                stroke="var(--accent)"
                strokeWidth="1.25"
                strokeDasharray="4 7"
                opacity="0.6"
            />
        </svg>
    );
}
