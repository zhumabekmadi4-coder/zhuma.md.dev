export default function Loading() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin shadow-[0_0_15px_var(--color-primary)]"></div>
            <p className="mt-4 text-primary font-orbitron animate-pulse uppercase tracking-widest text-sm">System Initializing...</p>
        </div>
    )
}
