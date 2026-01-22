import Link from "next/link"

export function AppFooter() {
    return (
        <footer className="w-full border-t bg-muted/40 py-12">
            <div className="container px-4 md:px-6 grid gap-8 md:grid-cols-3">
                {/* Brand */}
                <div>
                    <h3 className="text-lg font-bold mb-4">Shabana Home Tuition</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                        Professional concept-based home and online tuition for Classes 1–10.
                        Focused on building strong foundations in Maths, Science, and Social Science.
                    </p>
                    <p className="mt-4 text-sm font-medium">Singapura, North Bangalore</p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-sm font-semibold mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        <li><Link href="/about" className="hover:text-primary">About Tutor</Link></li>
                        <li><Link href="/subjects" className="hover:text-primary">Subjects Offered</Link></li>
                        <li><Link href="/home-tuition-singapura" className="hover:text-primary">Home Tuition Area</Link></li>
                        <li><Link href="/online-tuition" className="hover:text-primary">Online Classes</Link></li>
                        <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
                    </ul>
                </div>

                {/* Contact/Privacy */}
                <div>
                    <h3 className="text-sm font-semibold mb-4">Get in Touch</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                        Interested in a free demo class? Request a call back and we will reach out to you personally.
                    </p>
                    <div className="space-y-2">
                        <Link href="/contact" className="text-sm font-medium text-primary hover:underline">
                            Request Call Back &rarr;
                        </Link>
                    </div>
                </div>
            </div>
            <div className="container px-4 md:px-6 mt-8 pt-8 border-t text-center text-xs text-muted-foreground">
                <p>&copy; {new Date().getFullYear()} Shabana Home Tuition. All rights reserved.</p>
            </div>
        </footer>
    )
}
