<?php

use Illuminate\Support\Facades\Route;

Route::view('/', 'catalogue')->name('catalogue');
Route::view('/panier', 'cart')->name('cart');
