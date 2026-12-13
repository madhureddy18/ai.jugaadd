import torch, torch.nn as nn, torch.nn.functional as F
class MHA(nn.Module):
    """Same weights/names as flash_attn's cross-attention MHA (Wq, Wkv, out_proj), using torch SDPA."""
    def __init__(self, embed_dim, num_heads, cross_attn=False, qkv_proj_bias=True, out_proj_bias=True, **kw):
        super().__init__()
        self.embed_dim, self.num_heads, self.cross_attn = embed_dim, num_heads, cross_attn
        self.head_dim = embed_dim // num_heads
        if cross_attn:
            self.Wq = nn.Linear(embed_dim, embed_dim, bias=qkv_proj_bias)
            self.Wkv = nn.Linear(embed_dim, 2 * embed_dim, bias=qkv_proj_bias)
        else:
            self.Wqkv = nn.Linear(embed_dim, 3 * embed_dim, bias=qkv_proj_bias)
        self.out_proj = nn.Linear(embed_dim, embed_dim, bias=out_proj_bias)
    def forward(self, x, x_kv=None, **kw):
        B, S, _ = x.shape; H, D = self.num_heads, self.head_dim
        if self.cross_attn:
            q = self.Wq(x).view(B, S, H, D)
            kv = self.Wkv(x if x_kv is None else x_kv); k, v = kv.view(B, kv.shape[1], 2, H, D).unbind(2)
        else:
            q, k, v = self.Wqkv(x).view(B, S, 3, H, D).unbind(2)
        o = F.scaled_dot_product_attention(q.transpose(1, 2), k.transpose(1, 2), v.transpose(1, 2))
        return self.out_proj(o.transpose(1, 2).reshape(B, S, H * D))
