
'use client';

import type React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation'; // Import useRouter for navigation

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label'; // Ensure Label is imported if used explicitly
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { auth } from '@/lib/firebase'; // Import Firebase auth instance
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  type AuthError
} from 'firebase/auth';
import { cn } from '@/lib/utils';

const loginSchema = z.object({
  email: z.string().email({ message: 'تکایە ئیمێلێکی دروست بنووسە.' }),
  password: z.string().min(1, { message: 'پاسوۆرد پێویستە.' }),
});
type LoginFormData = z.infer<typeof loginSchema>;

const signUpSchema = z.object({
  email: z.string().email({ message: 'تکایە ئیمێلێکی دروست بنووسە.' }),
  password: z.string().min(6, { message: 'پاسوۆرد دەبێت لانیکەم ٦ پیت بێت.' }),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "پاسوۆردەکان ناگونجێن.",
  path: ['confirmPassword'],
});
type SignUpFormData = z.infer<typeof signUpSchema>;

export default function AuthPage() {
  const { toast } = useToast();
  const router = useRouter(); // Initialize useRouter

  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const signUpForm = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onLoginSubmit = async (data: LoginFormData) => {
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      toast({
        title: 'چوونەژوورەوە سەرکەوتوو بوو',
        description: 'بەخێربێیتەوە!',
      });
      loginForm.reset();
      router.push('/'); // Redirect to homepage after successful login
    } catch (error) {
      const authError = error as AuthError;
      console.error('Login error:', authError);
      let errorMessage = 'هەڵەیەک ڕوویدا لە کاتی چوونەژوورەوە.';
      if (authError.code === 'auth/user-not-found' || authError.code === 'auth/wrong-password' || authError.code === 'auth/invalid-credential') {
        errorMessage = 'ئیمەیڵ یان پاسوۆرد هەڵەیە.';
      }
      toast({
        title: 'هەڵە لە چوونەژوورەوە',
        description: errorMessage,
        variant: 'destructive',
      });
      loginForm.reset(); // Reset form fields on login failure
    }
  };

  const onSignUpSubmit = async (data: SignUpFormData) => {
    try {
      await createUserWithEmailAndPassword(auth, data.email, data.password);
      toast({
        title: 'خۆتۆمارکردن سەرکەوتوو بوو',
        description: 'هەژمارەکەت بە سەرکەوتوویی دروستکرا. ئێستا دەتوانیت بچیتە ژوورەوە.',
      });
      signUpForm.reset();
      // Optionally redirect or switch to login tab
      // router.push('/'); 
    } catch (error) {
      const authError = error as AuthError;
      console.error('Sign up error:', authError);
      let errorMessage = 'هەڵەیەک ڕوویدا لە کاتی خۆتۆمارکردن.';
      if (authError.code === 'auth/email-already-in-use') {
        errorMessage = 'ئەم ئیمەیڵە پێشتر بەکارهاتووە.';
      }
      toast({
        title: 'هەڵە لە خۆتۆمارکردن',
        description: errorMessage,
        variant: 'destructive',
      });
      // Optionally, you might want to reset the sign-up form on failure too:
      // signUpForm.reset(); 
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow pt-24 pb-10 md:pt-32 md:pb-12 flex items-center justify-center">
        <div className="container mx-auto px-4 flex flex-col items-center">
          <Button asChild variant="outline" className="w-auto mb-6 md:mb-8 group transition-all hover:shadow-md hover:border-primary/50 self-start max-w-max">
             <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              بگەڕێوە بۆ ماڵەوە
            </Link>
          </Button>

          <Tabs defaultValue="login" className="w-full max-w-md">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">چوونەژوورەوە</TabsTrigger>
              <TabsTrigger value="signup">خۆتۆمارکردن</TabsTrigger>
            </TabsList>
            <TabsContent value="login">
              <Card className={cn(
                "shadow-2xl bg-card border-border/30 rounded-xl flex flex-col",
                "animate-in fade-in-50 slide-in-from-bottom-8 duration-500 ease-out",
                "min-h-[520px]"
                )}>
                <CardHeader>
                  <CardTitle className="font-headline text-3xl text-primary">بەخێربێیتەوە!</CardTitle>
                  <CardDescription>
                    زانیارییەکانی خۆت بنووسە بۆ چوونە ناو هەژماری StreamVerse.
                  </CardDescription>
                </CardHeader>
                <Form {...loginForm}>
                  <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="flex flex-col flex-grow">
                    <CardContent className="space-y-4 flex-grow">
                      <FormField
                        control={loginForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>ئیمێل</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="you@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={loginForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>پاسوۆرد</FormLabel>
                            <FormControl>
                              <Input type="password" placeholder="••••••••" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </CardContent>
                    <CardFooter className="flex flex-col items-stretch mt-auto">
                      <Button 
                        type="submit" 
                        className="w-full font-headline tracking-wider text-base py-3 hover:scale-105 active:scale-100 transform transition-transform duration-150" 
                        disabled={loginForm.formState.isSubmitting}
                      >
                        {loginForm.formState.isSubmitting ? 'چوونەژوورەوە...' : 'چوونەژوورەوە'}
                      </Button>
                       <p className="mt-4 text-center text-sm text-muted-foreground">
                        پاسوۆردەت لەبیرکردووە؟{' '}
                        <Link href="#" className="underline hover:text-primary">
                          دووبارە کردنەوە
                        </Link>
                      </p>
                    </CardFooter>
                  </form>
                </Form>
              </Card>
            </TabsContent>
            <TabsContent value="signup">
              <Card className={cn(
                "shadow-2xl bg-card border-border/30 rounded-xl flex flex-col",
                "animate-in fade-in-50 slide-in-from-bottom-8 duration-500 ease-out",
                "min-h-[520px]"
              )}>
                <CardHeader>
                  <CardTitle className="font-headline text-3xl text-primary">بەشداریکردن لە StreamVerse</CardTitle>
                  <CardDescription>
                    هەژمارێک دروست بکە بۆ گەشتنی بێسنوور لە کات بەسەربردن.
                  </CardDescription>
                </CardHeader>
                <Form {...signUpForm}>
                  <form onSubmit={signUpForm.handleSubmit(onSignUpSubmit)} className="flex flex-col flex-grow">
                    <CardContent className="space-y-4 flex-grow">
                       <FormField
                        control={signUpForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>ئیمێل</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="you@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={signUpForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>پاسوۆرد</FormLabel>
                            <FormControl>
                              <Input type="password" placeholder="پاسوۆردێکی بەهێز هەڵبژێرە" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={signUpForm.control}
                        name="confirmPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>دووبارە پاسوۆردەکە بنووسە</FormLabel>
                            <FormControl>
                              <Input type="password" placeholder="دووبارە پاسوۆردەکە بنووسە" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </CardContent>
                    <CardFooter className="flex flex-col items-stretch mt-auto">
                      <Button 
                        type="submit" 
                        className="w-full font-headline tracking-wider text-base py-3 hover:scale-105 active:scale-100 transform transition-transform duration-150" 
                        disabled={signUpForm.formState.isSubmitting}
                      >
                        {signUpForm.formState.isSubmitting ? 'دروستکردنی هەژمار...' : 'خۆتۆمارکردن'}
                      </Button>
                       <p className="mt-4 text-center text-sm text-muted-foreground">
                        بە خۆتۆمارکردن، ڕازی دەبیت بە{' '}
                        <Link href="#" className="underline hover:text-primary">
                          مەرجەکانی خزمەتگوزاری
                        </Link>.
                      </p>
                    </CardFooter>
                  </form>
                </Form>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
}

