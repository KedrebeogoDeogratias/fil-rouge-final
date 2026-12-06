<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash; use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $data = $request->validate([
            'name'     => 'required|string|max:255',
            'email'    => 'required|email|unique:users,email',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $user = User::create([
            'name'     => $data['name'],
            'email'    => $data['email'],
            'password' => Hash::make($data['password']),
            'role'     => 'user',
        ]);

        return response()->json([
            'user'  => $user,
            'token' => $user->createToken('api-token')->plainTextToken,
        ], 201);
    }

    public function login(Request $request)
    {
        $data = $request->validate([
            'email'    => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::where('email', $data['email'])->first();

        if (! $user || ! Hash::check($data['password'], $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Identifiants incorrects.'],
            ]);
        }

        $basket = DB::table('cart_items')
        ->join('produits', 'cart_items.produit_id', '=', 'produits.id')
        ->where('cart_items.user_id', $user->id)
        ->orderBy('produits.id')
        ->get([
            'produits.id',
            'produits.designation_p as designationP',
            'produits.prix_ht as prixHt',
            'produits.image_p as imageP',
            'produits.stock_p as stockP',
            'cart_items.qty',
        ]);

    return response()->json([
        'user'   => $user,
        'token'  => $user->createToken('api-token')->plainTextToken,
        'basket' => $basket,
    ]);
    }

    public function me(Request $request)
    {
        return $request->user();
    }

    public function logout(Request $request)
{
    $user = $request->user();

    $data = $request->validate([
        'basket'       => ['sometimes', 'array'],
        'basket.*.id'  => ['required', 'integer', 'distinct', 'exists:produits,id'],
        'basket.*.qty' => ['required', 'integer', 'min:1'],
    ]);

    DB::transaction(function () use ($user, $data) {
        if ($user->role !== 'admin' && array_key_exists('basket', $data)) {
            DB::table('cart_items')->where('user_id', $user->id)->delete();

            foreach ($data['basket'] as $item) {
                DB::table('cart_items')->insert([
                    'user_id'   => $user->id,
                    'produit_id' => $item['id'],
                    'qty'        => $item['qty'],
                ]);
            }
        }

        $user->currentAccessToken()->delete();
    });

    return response()->json(['message' => 'Déconnecté']);
}
}