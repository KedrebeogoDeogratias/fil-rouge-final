@extends('layouts.app')

@section('title', 'Fil Rouge — Panier')
@section('description', 'Votre panier — Fil Rouge catalogue premium.')

@section('content')
    <x-navbar />

    <main id="cart-page" class="mx-auto max-w-7xl px-4 pb-24 pt-8 sm:pt-12">
        <div class="mb-8">
            <p class="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">Commande</p>
            <h1 class="mt-1 font-display text-3xl font-semibold text-white">Panier</h1>
            <p class="mt-2 text-sm text-slate-400">Vérifiez vos articles avant de continuer.</p>
        </div>

        <div id="cart-empty" class="glass hidden rounded-3xl p-12 text-center">
            <p class="font-display text-lg font-semibold text-white">Votre panier est vide</p>
            <p class="mt-1 text-sm text-slate-500">Parcourez le catalogue pour ajouter des produits.</p>
            <a href="{{ url('/') }}#catalogue" class="btn-primary mt-6 inline-flex">Retour au catalogue</a>
        </div>

        <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <div id="cart-list" class="space-y-3"></div>

            <aside id="cart-summary" class="glass hidden h-fit rounded-3xl p-5 lg:sticky lg:top-28">
                <p class="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">Récapitulatif</p>
                <div class="mt-4 flex items-end justify-between gap-3">
                    <span class="text-sm text-slate-400">Total HT</span>
                    <span id="cart-total" class="font-display text-2xl font-semibold text-white">0,00 €</span>
                </div>
                <a href="{{ url('/') }}#catalogue" class="btn-ghost mt-5 inline-flex w-full justify-center">Continuer vos achats</a>
            </aside>
        </div>
    </main>

    <x-admin-panel />
    <x-auth-modal />
    <x-confirm-modal />
@endsection
