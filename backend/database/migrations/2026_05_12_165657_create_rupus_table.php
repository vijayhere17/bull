<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('rupus', function (Blueprint $table) {

            $table->id();

            $table->date('date');

            $table->foreignId('party_id')
                ->constrained('parties')
                ->cascadeOnDelete();

            $table->foreignId('bank_id')
                ->nullable()
                ->constrained('banks')
                ->nullOnDelete();

            $table->decimal('gold', 12, 3)->default(0);
            $table->decimal('gold_qty', 12, 3)->default(0);
            $table->decimal('gold_rate', 12, 3)->default(0);
            $table->decimal('gold_rate_amount', 12, 3)->default(0);

            $table->decimal('amount', 12, 2)->default(0);

            $table->decimal('badlo', 12, 3)->default(0);

            $table->decimal('total_gross', 12, 3)->default(0);

            $table->decimal('total_fine', 12, 3)->default(0);

            $table->text('narration')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('rupus');
    }
};