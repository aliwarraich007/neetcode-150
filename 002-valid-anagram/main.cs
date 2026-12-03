
public class Solution
{
    public bool IsAnagram(string s, string t)
    {
        if (s.Length != t.Length) return false;

        Dictionary<char, int> frequencyOfS = new();
        Dictionary<char, int> frequencyOfT = new();

        foreach (char c in s)
        {
            if (frequencyOfS.ContainsKey(c))
            {
                int v = frequencyOfS[c];
                frequencyOfS[c] = v + 1;
            }
            else
            {
                frequencyOfS.Add(c, 1);
            }
        }

        foreach (char c in t)
        {
            if (frequencyOfT.ContainsKey(c))
            {
                int v = frequencyOfT[c];
                frequencyOfT[c] = v + 1;
            }
            else
            {
                frequencyOfT.Add(c, 1);
            }
        }

        foreach (var item in frequencyOfS)
        {
            if (!frequencyOfT.ContainsKey(item.Key))
                return false;

            int counterS = item.Value;
            int counterT = frequencyOfT[item.Key];

            if (counterS != counterT)
                return false;
        }

        return true;
    }
}
