class CreateCharacters < ActiveRecord::Migration[8.1]
  def change
    create_table :characters do |t|
      t.string :name
      t.integer :xStart
      t.integer :xEnd
      t.integer :yStart
      t.integer :yEnd

      t.timestamps
    end
  end
end
