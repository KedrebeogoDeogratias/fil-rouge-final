@extends('layouts.app')

@section('title', 'Fil Rouge — Catalogue premium')
@section('description', 'Catalogue premium — API Laravel, API Platform et Sanctum.')

@section('content')
    <x-navbar />

    <main class="mx-auto max-w-7xl px-4 pb-24 pt-8 sm:pt-12">
        <x-hero />
        <x-filters />
        <x-product-grid />
    </main>

    <x-admin-panel />
    <x-auth-modal />
    <x-confirm-modal />
@endsection
