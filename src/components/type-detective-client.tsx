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
             <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="space-y-2">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Start Your Investigation</h2>
                    <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
                        Paste the raw font table data below to begin your analysis. The AI will dissect the data and reveal its secrets.
                    </p>
                </div>
            </div>

            <Card className="bg-card/50 max-w-4xl mx-auto w-full">
                <CardHeader>
                    <CardTitle>Font Data Input</CardTitle>
                    <CardDescription>Our AI needs the raw data from a font table to perform its forensic analysis.</CardDescription>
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
                <div className="space-y-4 max-w-4xl mx-auto w-full">
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-24 w-full" />
                </div>
            )}

            {analysisResult && (
                <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3 max-w-4xl mx-auto w-full">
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
                                <ShieldCheck className="w-8 h-8 text-success" />
                            )}
                             <div>
                                <CardTitle>Modification Detection</CardTitle>
                                 <CardDescription>Scans for font alterations</CardDescription>
                             </div>
                        </CardHeader>
                        <CardContent>
                             <p className={`text-lg font-semibold ${analysisResult.fontModification.isModified ? 'text-destructive' : 'text-success'}`}>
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
