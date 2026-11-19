<!DOCTYPE html>
<html lang="fr">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="description" content="@yield('description', 'Catalogue premium — API Laravel, API Platform et Sanctum.')">
        <title>@yield('title', 'Fil Rouge — Catalogue premium')</title>

        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=inter:400,500,600,700|sora:400,500,600,700" rel="stylesheet" />

        @vite(['resources/css/app.css', 'resources/js/app.js'])
        @stack('head')
    </head>
    <body id="top" class="min-h-screen overflow-x-hidden bg-[#05060a] font-sans text-slate-100 antialiased">
        <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            <div class="animate-float-slow absolute -left-40 -top-40 h-[38rem] w-[38rem] rounded-full bg-indigo-600/25 blur-[150px]"></div>
            <div class="animate-float-slower absolute -right-48 top-1/4 h-[34rem] w-[34rem] rounded-full bg-fuchsia-600/20 blur-[150px]"></div>
            <div class="animate-float-slow absolute bottom-0 left-1/3 h-[30rem] w-[30rem] rounded-full bg-cyan-500/15 blur-[150px]"></div>
            <div class="bg-grid absolute inset-0 opacity-[0.35]"></div>
            <div class="bg-noise absolute inset-0 opacity-[0.04]"></div>
        </div>

        @yield('content')

        <div id="toasts" class="pointer-events-none fixed bottom-4 right-4 z-[70] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2"></div>

        <x-footer />

        @stack('scripts')
    </body>
</html>
