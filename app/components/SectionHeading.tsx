type SectionHeadingProps = {
    kicker: string;
    title: string;
    intro: string;
};

export default function SectionHeading({ kicker, title, intro }: SectionHeadingProps) {
    return (
        <div className="mb-10">
            <p className="mb-3 flex items-center gap-3 font-mono text-xs font-semibold
            uppercase tracking-[0.14em] text-[#8a7a00]">
                <span className="h-[3px] w-7 rounded bg-gold" aria-hidden="true"/>
                {kicker}
            </p>
            <h2 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
                {title}
            </h2>
            {
                intro? (
                    <p className="mt-4 max-w-2xl text-[1.05rem] leading-8 text-muted">
                        {intro}
                    </p>
                ) : null
            }
        </div>
    );
}