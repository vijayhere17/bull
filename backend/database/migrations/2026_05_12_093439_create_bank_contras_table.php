<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bank_contras', function (Blueprint $table) {

            $table->id();

            $table->date('date');

            $table->string('from_account');

            $table->string('to_account');

            $table->decimal('amount', 15, 2);

            $table->text('narration')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bank_contras');
    }
};