import java.util.Arrays;


public class HashTable{
    private static final int TABLE_SIZE = 100;
    private Record[] htable = new Record[TABLE_SIZE];

    //new record
    public void put(Object key,Object val){
        int keycode = key.hashCode();
        int step = 0;
        int row = hash(keycode,step);
        while(!isEmpty(row)){
            row = hash(keycode,++step);
        }
        htable[row] = new Record(key, val);

    }
    public boolean isEmpty(int row){
        return htable[row] == null;
    }


    public int hash(int key, int step){
        if(step==0) return key%TABLE_SIZE;
        else{
            return (key%TABLE_SIZE + step*step) % TABLE_SIZE;
        }
    }

    public boolean iskeyexist(Object key){
        int keycode = key.hashCode();
        int step = 0;
        int row = hash(keycode,step);
        while(htable[row]!=null && !htable[row].getKey().equals(key)){
            row = hash(keycode,++step);
        }
        if(htable[row] != null) return true;
        return false;
    }

    public void get(Object key){
        int keycode = key.hashCode();
        int step = 0;
        int row = hash(keycode,step);
        while(htable[row]!=null && !htable[row].getKey().equals(key)){
            row = hash(keycode,++step);
        }
        if(htable[row] != null) 
         System.out.println(htable[row].getVal());
        
    }

    // public void print_table(){
    //     for(int i=0;i<TABLE_SIZE;i++){
    //         System.out.print(htable[i]);
    //     }
    // }

    @Override
    public String toString(){
        return Arrays.deepToString(htable);
    }



    class Record{
        Object key;
        Object val;
      
        public Record(Object key, Object val) {
            this.key = key;
            this.val = val;
        }

        public Object getKey() {
            return key;
        }
        public void setKey(Object key) {
            this.key = key;
        }
        public Object getVal() {
            return val;
        }
        public void setVal(Object val) {
            this.val = val;
        }

        
    }
    public static void main(String[] args) {
        HashTable ht = new HashTable();
        ht.put("4", 40);
		ht.put("6", 60);
		ht.put("7", 70);
		ht.put("8", 80);
		ht.put("9", 90);
		ht.put("5", 50);
        ht.put("5", 50);
		System.out.println(ht.iskeyexist("2"));
		System.out.println(ht.iskeyexist("4"));
		ht.get("7");
        //System.out.println(ht);
    }
     
}