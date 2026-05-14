<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('havaalos', function (Blueprint $table) {

            $table->unsignedBigInteger('from_party_id')
                ->nullable()
                ->after('date');

            $table->unsignedBigInteger('to_party_id')
                ->nullable()
                ->after('from_party_id');

            $table->decimal('gold', 15, 3)
                ->default(0)
                ->after('to_party_id');

            $table->decimal('silver', 15, 3)
                ->default(0)
                ->after('gold');

        });
    }

    public function down(): void
    {
        Schema::table('havaalos', function (Blueprint $table) {

            $table->dropColumn([
                'from_party_id',
                'to_party_id',
                'gold',
                'silver',
            ]);

        });
    }
};