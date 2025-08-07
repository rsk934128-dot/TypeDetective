"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { analyzeFontData, type AnalysisResult } from '@/app/actions';
import { FileText, Fingerprint, ScanText, ShieldAlert, ShieldCheck, Copy, LoaderCircle, User } from 'lucide-react';

const initialFontData = `Sample font data for analysis. This is a simple string to demonstrate the app's functionality.`;

export default function TypeDetectiveClient() {
    const [fontData, setFontData] = useState<string>(initialFontData);
    const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const { toast } = useToast();

    const handleAnalyze = async () => {
        setIsLoading(true);
        setAnalysisResult(null);
        const result = await analyzeFontData(fontData);
        if (result.success) {
            setAnalysisResult(result.data);
        } else {
            toast({
                variant: "destructive",
                title: "Analysis Failed",
                description: result.error,
            });
        }
        setIsLoading(false);
    };

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        toast({
            title: "Copied to clipboard",
        });
    };

    return (
        <div className="flex flex-col gap-8">
            <header className="flex justify-between items-center text-center">
                <div />
                <div>
                    <h1 className="text-5xl font-bold font-headline text-primary">TypeDetective</h1>
                    <p className="text-muted-foreground mt-2">
                        Your AI-powered font forensics expert.
                    </p>
                </div>
                <Link href="/login" passHref>
                    <Button variant="ghost">
                        <User className="mr-2" />
                        Login
                    </Button>
                </Link>
            </header>

            <Card className="bg-card/50">
                <CardHeader>
                    <CardTitle>Font Data Input</CardTitle>
                    <CardDescription>Paste the raw font table data below to begin your investigation.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Textarea
                        value={fontData}
                        onChange={(e) => setFontData(e.target.value)}
                        placeholder="Paste font data here..."
                        className="min-h-[200px] font-code text-xs bg-background"
                    />
                    <Button onClick={handleAnalyze} disabled={isLoading} className="mt-4 w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                        {isLoading ? (
                            <>
                                <LoaderCircle className="animate-spin mr-2" />
                                Analyzing...
                            </>
                        ) : (
                            <>
                                <ScanText className="mr-2" />
                                Analyze Font Data
                            </>
                        )}
                    </Button>
                </CardContent>
            </Card>

            {isLoading && (
                <div className="space-y-4">
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-24 w-full" />
                </div>
            )}

            {analysisResult && (
                <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center gap-4">
                             <FileText className="w-8 h-8 text-accent" />
                            <div>
                                <CardTitle>Text Context Analysis</CardTitle>
                                 <CardDescription>Document Type identification</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-2xl font-bold">{analysisResult.textContext.documentType}</p>
                            <div className="flex items-center gap-2 mt-2">
                                <Progress value={analysisResult.textContext.confidence * 100} className="h-2" />
                                <span className="text-sm font-medium text-muted-foreground">{Math.round(analysisResult.textContext.confidence * 100)}%</span>
                            </div>
                             <p className="text-xs text-muted-foreground mt-1">Confidence Score</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center gap-4">
                            {analysisResult.fontModification.isModified ? (
                               <ShieldAlert className="w-8 h-8 text-destructive" />
                            ) : (
                                <ShieldCheck className="w-8 h-8 text-green-500" />
                            )}
                             <div>
                                <CardTitle>Modification Detection</CardTitle>
                                 <CardDescription>Scans for font alterations</CardDescription>
                             </div>
                        </CardHeader>
                        <CardContent>
                             <p className={`text-lg font-semibold ${analysisResult.fontModification.isModified ? 'text-destructive' : 'text-green-500'}`}>
                                {analysisResult.fontModification.isModified ? "Font Modified" : "Original Font"}
                            </p>
                            <p className="text-sm text-muted-foreground mt-1">{analysisResult.fontModification.reason}</p>
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-3">
                        <CardHeader>
                             <div className="flex justify-between items-center">
                                 <div className="flex items-center gap-4">
                                    <Fingerprint className="w-8 h-8 text-accent" />
                                    <div>
                                        <CardTitle>Extracted Strings</CardTitle>
                                        <CardDescription>Readable strings found in the font data.</CardDescription>
                                    </div>
                                 </div>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleCopy(analysisResult.stringExtraction.extractedStrings)}
                                >
                                    <Copy />
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <pre className="bg-background p-4 rounded-md text-xs font-code max-h-60 overflow-auto">
                                <code>{analysisResult.stringExtraction.extractedStrings}</code>
                            </pre>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}
