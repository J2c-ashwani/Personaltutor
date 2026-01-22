'use client'

import { useFormState, useFormStatus } from "react-dom";
import { submitLead } from "@/actions/submit-lead";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { useEffect, useRef } from "react";

const initialState = {
    success: false,
    message: "",
    errors: {},
};

function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <Button type="submit" className="w-full" disabled={pending}>
            {pending ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                </>
            ) : (
                "Request Call Back"
            )}
        </Button>
    );
}

export function LeadForm() {
    const [state, formAction] = useFormState(submitLead, initialState);
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        if (state.success && formRef.current) {
            formRef.current.reset();
        }
    }, [state.success]);

    return (
        <Card className="w-full max-w-md shadow-lg border-t-4 border-t-primary">
            <CardHeader>
                <CardTitle className="text-xl text-center">
                    Request a Free Consultation
                </CardTitle>
                <p className="text-center text-sm text-muted-foreground">
                    Fill the form below and Shabana will call you back personally.
                </p>
            </CardHeader>
            <CardContent>
                {state.success ? (
                    <div className="bg-green-50 p-4 rounded-md text-green-800 text-center">
                        <p className="font-medium">Success!</p>
                        <p className="text-sm">{state.message}</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {state.message && !state.success && (
                            <div className="bg-destructive/15 text-destructive text-sm p-3 rounded-md">
                                {state.message}
                            </div>
                        )}
                    </div>
                )}

                <form action={formAction} ref={formRef} className="space-y-4 mt-4">
                    <div className="space-y-2">
                        <Input name="parentName" placeholder="Parent Name *" required />
                        {state.errors?.parentName && (
                            <p className="text-xs text-destructive">{state.errors.parentName}</p>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <select
                                name="studentClass"
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                required
                                defaultValue=""
                            >
                                <option value="" disabled>Select Class</option>
                                {[...Array(10)].map((_, i) => (
                                    <option key={i} value={`Class ${i + 1}`}>
                                        Class {i + 1}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <select
                                name="subject"
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                required
                                defaultValue=""
                            >
                                <option value="" disabled>Subject</option>
                                <option value="Maths">Maths</option>
                                <option value="Science">Science</option>
                                <option value="Social Science">Social Science</option>
                                <option value="All Subjects">All Subjects</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Input name="area" placeholder="Area" defaultValue="Singapura" />
                    </div>

                    <div className="space-y-2">
                        <Input name="preferredTime" placeholder="Preferred Time for Call *" required />
                    </div>

                    <div className="space-y-2">
                        <Textarea name="message" placeholder="Message (Optional)" />
                    </div>

                    <SubmitButton />
                </form>
            </CardContent>
        </Card>
    );
}
