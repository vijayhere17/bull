<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('accounts', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('account_group');
            $table->string('address')->nullable();
            $table->string('mobile_no')->nullable();
            $table->decimal('opening_gold', 12, 3)->default(0);
            $table->decimal('opening_silver', 12, 3)->default(0);
            $table->decimal('opening_amount', 15, 2)->default(0);
            $table->decimal('tds', 8, 2)->default(0);
            $table->boolean('is_cash_bank')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('accounts');
    }
};
